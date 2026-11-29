// Pure logic for /api/progress: validation, merge, request handling.
// Storage is injected so the logic can be tested without Vercel Blob.
import { createHash } from "node:crypto";

export const LIMITS = {
  bodyBytes: 16 * 1024,
  docBytes: 64 * 1024,
  namespaces: 8,
  keysPerNamespace: 500,
  valueChars: 40,
  maxFutureMs: 24 * 60 * 60 * 1000,
};

const KEY_RE = /^[a-z2-9]{24,64}$/; // sync key: lowercase letters and digits 2-9, chosen client side
const NS_RE = /^[a-z0-9-]{1,24}$/;
const ITEM_RE = /^[A-Za-z0-9_.:-]{1,40}$/;

const json = (status, body, extra = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extra,
    },
  });

export const blobPath = (key) =>
  "progress/" + createHash("sha256").update(key).digest("hex") + ".json";

export function emptyDoc() {
  return { v: 1, ns: {} };
}

function validValue(v) {
  if (typeof v === "number") return Number.isFinite(v) && Math.abs(v) < 1e9;
  if (typeof v === "string") return v.length <= LIMITS.valueChars;
  return false;
}

// Returns { ns, set } or { error }
export function parseUpdate(body, now = Date.now()) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { error: "Body must be an object" };
  const { ns, set } = body;
  if (typeof ns !== "string" || !NS_RE.test(ns)) return { error: "Bad namespace" };
  if (!set || typeof set !== "object" || Array.isArray(set)) return { error: "Missing set" };
  const entries = Object.entries(set);
  if (entries.length === 0 || entries.length > LIMITS.keysPerNamespace) return { error: "Bad number of items" };
  const clean = {};
  for (const [item, pair] of entries) {
    if (!ITEM_RE.test(item)) return { error: "Bad item id" };
    if (!Array.isArray(pair) || pair.length !== 2) return { error: "Bad item pair" };
    const [value, ts] = pair;
    if (!validValue(value)) return { error: "Bad value" };
    if (typeof ts !== "number" || !Number.isFinite(ts) || ts < 0) return { error: "Bad timestamp" };
    clean[item] = [value, Math.min(Math.floor(ts), now + LIMITS.maxFutureMs)];
  }
  return { ns, set: clean };
}

// Last write wins per item. Returns the merged document (new object).
export function mergeDoc(doc, ns, set) {
  const out = { v: 1, ns: { ...(doc && doc.ns ? doc.ns : {}) } };
  const cur = { ...(out.ns[ns] || {}) };
  for (const [item, [value, ts]] of Object.entries(set)) {
    const old = cur[item];
    if (!old || ts > old[1]) cur[item] = [value, ts];
  }
  out.ns[ns] = cur;
  return out;
}

function checkDocShape(doc) {
  const names = Object.keys(doc.ns);
  if (names.length > LIMITS.namespaces) return false;
  for (const n of names) if (Object.keys(doc.ns[n]).length > LIMITS.keysPerNamespace) return false;
  return JSON.stringify(doc).length <= LIMITS.docBytes;
}

/**
 * store: { read(path) -> { doc, etag } | null, write(path, doc, etag|null) -> void (throws {conflict:true} on lost race) }
 */
export async function handle(request, store, now = Date.now()) {
  const url = new URL(request.url);

  // Same-origin only: browsers add Origin on cross-site requests.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== url.host) return json(403, { error: "Cross-origin requests are not allowed" });

  if (request.method !== "GET" && request.method !== "POST") {
    return json(405, { error: "Use GET or POST" }, { Allow: "GET, POST" });
  }

  const auth = request.headers.get("authorization") || "";
  const key = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!KEY_RE.test(key)) return json(401, { error: "Missing or malformed sync key" });
  const path = blobPath(key);

  if (request.method === "GET") {
    const found = await store.read(path);
    const doc = found ? found.doc : emptyDoc();
    const nsParam = url.searchParams.get("ns");
    if (nsParam) {
      if (!NS_RE.test(nsParam)) return json(400, { error: "Bad namespace" });
      return json(200, { v: 1, ns: { [nsParam]: doc.ns[nsParam] || {} }, now });
    }
    return json(200, { ...doc, now });
  }

  const raw = await request.text();
  if (raw.length > LIMITS.bodyBytes) return json(413, { error: "Body too large" });
  let body;
  try { body = JSON.parse(raw); } catch { return json(400, { error: "Invalid JSON" }); }
  const parsed = parseUpdate(body, now);
  if (parsed.error) return json(400, { error: parsed.error });

  for (let attempt = 0; attempt < 4; attempt++) {
    const found = await store.read(path);
    const merged = mergeDoc(found ? found.doc : emptyDoc(), parsed.ns, parsed.set);
    if (!checkDocShape(merged)) return json(413, { error: "Stored progress too large" });
    try {
      await store.write(path, merged, found ? found.etag : null);
      return json(200, { v: 1, ns: { [parsed.ns]: merged.ns[parsed.ns] }, now });
    } catch (e) {
      if (!(e && e.conflict)) throw e;
    }
  }
  return json(409, { error: "Please retry" });
}
