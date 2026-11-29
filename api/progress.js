// Cross-device progress sync. Stores one small JSON document per sync key in a private Vercel Blob store.
// The sync key itself is never stored: only its SHA-256 names the blob.
import { get, put } from "@vercel/blob";
import { handle } from "./_progress-core.js";

const TTL_DAYS = 400; // refreshed on every write, so only abandoned keys expire

const store = {
  async read(path) {
    const res = await get(path, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200) return null;
    const text = await new Response(res.stream).text();
    return { doc: JSON.parse(text), etag: res.blob.etag };
  },
  async write(path, doc, etag) {
    try {
      await put(path, JSON.stringify(doc), {
        access: "private",
        contentType: "application/json",
        allowOverwrite: etag !== null,
        ifMatch: etag === null ? undefined : etag,
        addRandomSuffix: false,
        ttlDays: TTL_DAYS,
      });
    } catch (e) {
      const msg = String((e && e.message) || "");
      if ((e && e.name === "BlobPreconditionFailedError") || /already exists/i.test(msg)) {
        throw { conflict: true };
      }
      throw e;
    }
  },
};

export default {
  async fetch(request) {
    try {
      return await handle(request, store);
    } catch (e) {
      console.error("progress error", e && e.name, e && e.message);
      return new Response(JSON.stringify({ error: "Server error" }), {
        status: 500,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      });
    }
  },
};
