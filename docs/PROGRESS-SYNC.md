# Cross-device progress sync

Optional sync for small per-page state (currently the OE checklist). Everything still works offline and without an account: values are kept in the browser's `localStorage` first and synced in the background.

## How it works

- **No accounts, no cookies.** A device creates a random 25-character sync code (about 127 bits). Other devices join by typing the code or opening the `#sync=…` link. Anyone holding the code can read and change that progress, so it is treated like a password.
- **Server:** `api/progress.js` (Vercel Function, Node) stores one small JSON document per code in a **private Vercel Blob store** (`study-guides-progress`, region bom1). The blob is named by the SHA-256 of the code; the code itself is never stored or logged. `BLOB_READ_WRITE_TOKEN` is set on the Vercel project by the store connection.
- **Merge rule:** every item is `[value, timestamp]`; the newest timestamp wins per item. Server and client both merge, so two devices editing different items never overwrite each other. Resets are written as `0` values so they propagate.
- **Limits:** body 16 KB, document 64 KB, 8 namespaces, 500 items per namespace, item ids `[A-Za-z0-9_.:-]` up to 40 chars, values numbers or strings up to 40 chars. Same-origin only. Documents expire after 400 days without a write.
- **Client:** `assets/sync.js` (no dependencies). Pull on load, on focus, every 30 s while visible and when back online; push 0.7 s after a change and when the tab is hidden.

## Using it on another page

```html
<script src="/assets/sync.js"></script>
<script>
  var store = SGSync.create('dsgt');          // namespace: 1-24 chars [a-z0-9-]
  store.get('m6-q3'); store.set('m6-q3', 1);   // value: number or short string
  store.onChange(function (ids, info) { /* update the UI */ });
  SGSync.start();                              // after wiring listeners
</script>
```

Link and enable controls: copy the `#syncBox` markup, styles and `initSync` block from `oe/index.html`. Seed pre-existing local data with `store.seed(id, value)` so it merges instead of being overwritten.

## Tests and local preview

- `node scripts/test-progress-api.mjs` (validation, auth, merge, races)
- `node scripts/test-sync-client.mjs` (two simulated devices, offline, conflicts, reset)
- `node scripts/dev-server.mjs` serves the site with `/api/progress` backed by memory at http://127.0.0.1:4173

## Operating notes

- A public write endpoint can be spammed with new codes. **Rate limit not applied yet** (the tooling used to set this up lacked firewall permission). Add it in the Vercel dashboard: Project → Firewall → Add rule, "Rate limit progress sync": If Request Path equals `/api/progress`, then Rate Limit, fixed window, 60 requests per 60 seconds, key IP, action Deny. Normal use is about 2 requests per minute per device.
- Live check done 28 Nov 2026 against production (auth, merge by timestamp, size limits, key isolation, same-origin). One throwaway test document remains in the store and expires by itself.
- To wipe everything: delete the `study-guides-progress` store in Vercel Storage.
