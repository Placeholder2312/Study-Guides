// Two simulated devices sharing one in-memory server. Run: node scripts/test-sync-client.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { handle } from "../api/_progress-core.js";

const src = fs.readFileSync(new URL("../assets/sync.js", import.meta.url), "utf8");
const files = new Map(); let ver = 0;
const store = {
  async read(p) { const f = files.get(p); return f ? { doc: JSON.parse(JSON.stringify(f.doc)), etag: f.etag } : null; },
  async write(p, doc, etag) { const f = files.get(p); if ((f ? f.etag : null) !== etag) throw { conflict: true }; files.set(p, { doc, etag: "e" + ++ver }); },
};
let clock = 1_700_000_000_000;
function device(name, { offline = false } = {}) {
  const ls = new Map();
  const win = {
    localStorage: { getItem: (k) => (ls.has(k) ? ls.get(k) : null), setItem: (k, v) => ls.set(k, String(v)), removeItem: (k) => ls.delete(k) },
    location: { origin: "https://site.test", pathname: "/oe", search: "", hash: "" },
    history: { replaceState() {} },
    crypto: { getRandomValues: (a) => { for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256); return a; } },
    addEventListener() {}, setInterval: () => 0, setTimeout, clearTimeout,
    document: { hidden: false, addEventListener() {} },
    Promise, JSON, Date: class extends Date { static now() { return clock; } }, console,
  };
  win.state = { offline };
  win.fetch = async (url, opts) => {
    if (win.state.offline) throw new TypeError("offline");
    const res = await handle(new Request("https://site.test" + url, opts), store, clock);
    return res;
  };
  const ctx = vm.createContext({ ...win, window: win, document: win.document, localStorage: win.localStorage, fetch: win.fetch, Uint8Array, Date: win.Date, Object, Array, Math, Error, RegExp, String, Number, encodeURIComponent });
  ctx.window = ctx; ctx.global = ctx;
  vm.runInContext(src, ctx);
  return { name, ctx, SG: ctx.SGSync, win };
}
const plain = (o) => JSON.parse(JSON.stringify(o));
const settle = () => new Promise((r) => setTimeout(r, 30));
const run = async (d) => { await d.SG.start(); await settle(); };

// Device A turns sync on with existing local ticks
const A = device("phone");
const sa = A.SG.create("oe");
sa.seed("A1", 1); sa.seed("A2", 1);
A.SG.enable(); await A.SG.flush(); await settle();
const code = A.SG.code();
assert.match(code, /^([a-z2-9]{5} ){4}[a-z2-9]{5}$/);
assert.equal(A.SG.status().state, "synced");

// Device B links with the code (spaces and capitals tolerated)
clock += 1000;
const B = device("laptop");
const sb = B.SG.create("oe");
const seen = [];
sb.onChange((ids, info) => seen.push([ids.slice().sort().join(","), info.initial]));
B.SG.link(code.toUpperCase()); await settle();
assert.equal(sb.get("A1"), 1); assert.equal(sb.get("A2"), 1);
assert.deepEqual(plain(seen[0]), ["A1,A2", true]);

// B ticks A3 and unticks A1; A picks it up
clock += 1000; sb.set("A3", 1); sb.set("A1", 0); await B.SG.flush(); await settle();
clock += 1000; await A.SG.start(); await settle();
assert.deepEqual(plain(sa.all()), { A1: 0, A2: 1, A3: 1 });

// Offline edits on A sync later; on a real conflict the later edit wins
A.win.state.offline = true;
clock += 1000; sa.set("A4", 1); sa.set("A3", 0); sa.set("A5", 1); await A.SG.flush(); await settle();
assert.equal(A.SG.status().state, "offline");
clock += 500; sb.set("A5", 0); await B.SG.flush(); await settle(); // B edits A5 later than A's offline edit
A.win.state.offline = false;
clock += 5000; A.SG.link(code); await A.SG.flush(); await settle();
clock += 5000; await B.SG.start(); await settle();
assert.equal(sa.get("A5"), 0, "later edit from B wins on A");
assert.equal(sb.get("A5"), 0);
assert.equal(sa.get("A3"), 0); assert.equal(sb.get("A3"), 0, "A's offline edit reached B");
assert.equal(sa.get("A4"), 1); assert.equal(sb.get("A4"), 1);

// Reset on one device (tombstones) clears the other
clock += 1000; for (const id of ["A1", "A2", "A3", "A4", "A5"]) sa.set(id, 0); await A.SG.flush(); await settle();
clock += 1000; await B.SG.start(); await settle();
assert.deepEqual(plain(sb.all()), { A1: 0, A2: 0, A3: 0, A4: 0, A5: 0 });

// Bad codes
assert.throws(() => B.SG.link("tooshort"));
assert.throws(() => B.SG.link("abcde fghij klmnp qrstu vwxy1")); // contains '1'
// Unlink keeps local data
B.SG.unlink(); assert.equal(B.SG.enabled(), false); assert.equal(sb.get("A4"), 0);
// Server never saw the raw key
for (const p of files.keys()) assert.ok(!p.includes(code.replace(/ /g, "")));
console.log("sync client: all tests passed");
