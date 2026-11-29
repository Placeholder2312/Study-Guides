// Run: node scripts/test-progress-api.mjs
import assert from "node:assert/strict";
import { handle, mergeDoc, parseUpdate, blobPath } from "../api/_progress-core.js";

const KEY = "abcdefghjkmnpqrstvwxyz2345".slice(0, 26);
const OTHER = "zyxwvtsrqpnmkjhgfedcba9876".slice(0, 26);
const files = new Map(); let ver = 0;
const store = {
  async read(p) { const f = files.get(p); return f ? { doc: JSON.parse(JSON.stringify(f.doc)), etag: f.etag } : null; },
  async write(p, doc, etag) {
    const f = files.get(p);
    if ((f ? f.etag : null) !== etag) throw { conflict: true };
    files.set(p, { doc, etag: "e" + ++ver });
  },
};
const req = (method, { key = KEY, body, origin, path = "/api/progress" } = {}) =>
  new Request("https://study-guides-placeholder.vercel.app" + path, {
    method,
    headers: { ...(key ? { Authorization: "Bearer " + key } : {}), ...(origin ? { Origin: origin } : {}) },
    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  });
const call = async (r) => { const res = await handle(r, store, 1_000_000); return [res.status, await res.json()]; };

// auth
assert.equal((await call(req("GET", { key: "" })))[0], 401);
assert.equal((await call(req("GET", { key: "short" })))[0], 401);
assert.equal((await call(req("GET", { key: "ABCDEFGHJKMNPQRSTVWXYZ2345" })))[0], 401, "uppercase rejected");
// cross-origin
assert.equal((await call(req("GET", { origin: "https://evil.example" })))[0], 403);
assert.equal((await call(req("GET", { origin: "https://study-guides-placeholder.vercel.app" })))[0], 200);
// methods
assert.equal((await call(req("PUT", { body: {} })))[0], 405);
// empty read
let [s, b] = await call(req("GET"));
assert.equal(s, 200); assert.deepEqual(b.ns, {});
// first write creates
[s, b] = await call(req("POST", { body: { ns: "oe", set: { A1: [1, 100], B2: [1, 200] } } }));
assert.equal(s, 200); assert.deepEqual(b.ns.oe, { A1: [1, 100], B2: [1, 200] });
// last-write-wins per item, older write ignored
[s, b] = await call(req("POST", { body: { ns: "oe", set: { A1: [0, 150], B2: [0, 150] } } }));
assert.deepEqual(b.ns.oe, { A1: [0, 150], B2: [1, 200] });
// other key is isolated
[s, b] = await call(req("GET", { key: OTHER }));
assert.deepEqual(b.ns, {});
// separate namespaces
await call(req("POST", { body: { ns: "dsgt", set: { m1: [3, 5] } } }));
[s, b] = await call(req("GET"));
assert.deepEqual(Object.keys(b.ns).sort(), ["dsgt", "oe"]);
[s, b] = await call(req("GET", { path: "/api/progress?ns=oe" }));
assert.deepEqual(Object.keys(b.ns), ["oe"]);
// validation
for (const bad of [
  { ns: "OE", set: { A1: [1, 1] } },
  { ns: "oe", set: {} },
  { ns: "oe", set: { "bad id": [1, 1] } },
  { ns: "oe", set: { A1: [true, 1] } },
  { ns: "oe", set: { A1: ["x".repeat(41), 1] } },
  { ns: "oe", set: { A1: [1, -5] } },
  { ns: "oe", set: { A1: [1] } },
  [],
]) assert.equal((await call(req("POST", { body: bad })))[0], 400, JSON.stringify(bad));
assert.equal((await call(req("POST", { body: "{not json" })))[0], 400);
assert.equal((await call(req("POST", { body: "x".repeat(17000) })))[0], 413);
// timestamp clamp
[s, b] = await call(req("POST", { body: { ns: "oe", set: { C3: [1, 9e15] } } }));
assert.equal(b.ns.oe.C3[1], 1_000_000 + 86_400_000);
// conflict retry: first write loses a race, then succeeds
let raced = false;
const racing = { read: store.read, async write(p, d, e) { if (!raced) { raced = true; await store.write(p, mergeDoc(d, "oe", { Z9: [1, 1] }), e); } return store.write(p, d, e); } };
const res = await handle(req("POST", { body: { ns: "oe", set: { Y8: [1, 9] } } }), racing, 1_000_000);
assert.equal(res.status, 200);
const after = (await call(req("GET")))[1];
assert.ok(after.ns.oe.Z9 && after.ns.oe.Y8, "both writes survive a race");
// path never contains the key
assert.ok(!blobPath(KEY).includes(KEY));
assert.match(blobPath(KEY), /^progress\/[0-9a-f]{64}\.json$/);
console.log("progress api: all tests passed");
