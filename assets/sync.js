/*
 * Study Guides cross-device sync (progress, checklists, anything small).
 *
 * Works offline first: every value is stored in this browser's localStorage and
 * synced to /api/progress when a sync key is present. No account, no cookies.
 * The sync key is created on this device; whoever has it can read and write that
 * progress, so keep it private. The server only stores a hash of the key.
 *
 * Usage:
 *   var store = SGSync.create('oe');          // 'oe' = namespace for this page
 *   store.get('A1');                           // value or undefined
 *   store.set('A1', 1);                        // timestamped, queued, synced
 *   store.all();                               // { id: value }
 *   store.onChange(function (ids, info) {});   // remote changes arrived (info.initial on first pull)
 *   SGSync.onStatus(function (s) {});          // { state, lastSync, enabled }
 *   SGSync.enable(); SGSync.link(codeOrLink); SGSync.unlink(); SGSync.code(); SGSync.linkUrl(path);
 *
 * Values are numbers or short strings. Last write wins per item.
 */
(function (global) {
  'use strict';

  var API = '/api/progress';
  var KEY_STORE = 'sg-sync-v1:key';
  var PREFIX = 'sg-sync-v1:ns:';
  var ALPHABET = 'abcdefghijklmnopqrstuvwxyz23456789';
  var KEY_LEN = 25;
  var KEY_RE = /^[a-z2-9]{24,64}$/;
  var POLL_MS = 30000;
  var DEBOUNCE_MS = 700;

  var stores = {};
  var statusFns = [];
  var status = { state: 'off', lastSync: 0, enabled: false };
  var timer = null, poll = null, running = false, again = false, backoff = 0;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function now() { return Date.now(); }

  function getKey() { var k = lsGet(KEY_STORE); return k && KEY_RE.test(k) ? k : ''; }

  function randomKey() {
    var out = '';
    var c = global.crypto || global.msCrypto;
    if (!c || !c.getRandomValues) throw new Error('This browser cannot create a secure sync code.');
    var limit = 256 - (256 % ALPHABET.length);
    while (out.length < KEY_LEN) {
      var buf = new Uint8Array(32);
      c.getRandomValues(buf);
      for (var i = 0; i < buf.length && out.length < KEY_LEN; i++) {
        if (buf[i] < limit) out += ALPHABET.charAt(buf[i] % ALPHABET.length);
      }
    }
    return out;
  }

  function normalise(input) {
    var s = String(input || '');
    var m = s.match(/sync=([A-Za-z2-9\s-]+)/);
    if (m) s = m[1];
    s = s.toLowerCase().replace(/[\s-]/g, '');
    return /^[a-z2-9]{25}$/.test(s) ? s : '';
  }

  function setStatus(state) {
    status.state = state;
    status.enabled = !!getKey();
    if (state === 'synced') status.lastSync = now();
    for (var i = 0; i < statusFns.length; i++) { try { statusFns[i](snapshot()); } catch (e) {} }
  }
  function snapshot() { return { state: status.state, lastSync: status.lastSync, enabled: !!getKey() }; }

  function load(ns) {
    var raw = lsGet(PREFIX + ns), d = { items: {}, dirty: {} };
    if (raw) { try { var p = JSON.parse(raw); if (p && p.items) d = { items: p.items, dirty: p.dirty || {} }; } catch (e) {} }
    return d;
  }

  function create(ns) {
    if (stores[ns]) return stores[ns];
    var data = load(ns), listeners = [], firstPull = true;
    function save() { lsSet(PREFIX + ns, JSON.stringify(data)); }

    var api = {
      ns: ns,
      get: function (id) { var p = data.items[id]; return p ? p[0] : undefined; },
      all: function () { var o = {}; for (var k in data.items) o[k] = data.items[k][0]; return o; },
      set: function (id, value) {
        var cur = data.items[id];
        if (cur && cur[0] === value) return;
        data.items[id] = [value, Math.max(now(), cur ? cur[1] + 1 : 0)];
        data.dirty[id] = 1;
        save();
        schedule();
      },
      // Seed values that existed before sync (older timestamp, so any real edit wins).
      seed: function (id, value) { if (!data.items[id]) { data.items[id] = [value, 1]; data.dirty[id] = 1; save(); } },
      onChange: function (fn) { listeners.push(fn); },
      _dirtyPairs: function () { var o = {}, n = 0; for (var k in data.dirty) if (data.items[k]) { o[k] = data.items[k]; n++; } return n ? o : null; },
      _markAllDirty: function () { for (var k in data.items) data.dirty[k] = 1; save(); },
      _merge: function (remote, sent) {
        var changed = [], k;
        for (k in remote) {
          var r = remote[k], l = data.items[k];
          if (!l || r[1] > l[1]) { data.items[k] = r; delete data.dirty[k]; changed.push(k); }
          else if (l[1] === r[1]) { delete data.dirty[k]; }
        }
        for (k in sent || {}) {
          var l2 = data.items[k];
          if (l2 && l2[1] <= sent[k][1] && remote[k] && remote[k][1] >= sent[k][1]) delete data.dirty[k];
        }
        for (k in data.items) { if (!remote[k]) data.dirty[k] = 1; } // local-only items go up next round
        save();
        var info = { initial: firstPull };
        firstPull = false;
        if (changed.length) for (var i = 0; i < listeners.length; i++) { try { listeners[i](changed, info); } catch (e) {} }
        else if (info.initial) for (var j = 0; j < listeners.length; j++) { try { listeners[j]([], info); } catch (e) {} }
      },
    };
    stores[ns] = api;
    return api;
  }

  function request(method, path, key, body) {
    var opts = { method: method, headers: { 'Authorization': 'Bearer ' + key }, cache: 'no-store', credentials: 'omit', keepalive: method === 'POST' };
    if (body) { opts.headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(body); }
    return fetch(path, opts).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (j) {
        if (!res.ok) { var e = new Error(j.error || ('HTTP ' + res.status)); e.status = res.status; throw e; }
        return j;
      });
    });
  }

  function cycle() {
    var key = getKey();
    if (!key) { setStatus('off'); return Promise.resolve(); }
    if (running) { again = true; return Promise.resolve(); }
    running = true;
    setStatus('syncing');
    var names = Object.keys(stores);
    var chain = Promise.resolve();
    names.forEach(function (ns) {
      chain = chain.then(function () {
        var st = stores[ns], pairs = st._dirtyPairs();
        var p = pairs
          ? request('POST', API, key, { ns: ns, set: pairs }).then(function (j) { st._merge((j.ns && j.ns[ns]) || {}, pairs); })
          : Promise.resolve();
        return p.then(function () {
          return request('GET', API + '?ns=' + encodeURIComponent(ns), key).then(function (j) {
            st._merge((j.ns && j.ns[ns]) || {}, null);
            var leftovers = st._dirtyPairs();
            if (leftovers) return request('POST', API, key, { ns: ns, set: leftovers }).then(function (j2) { st._merge((j2.ns && j2.ns[ns]) || {}, leftovers); });
          });
        });
      });
    });
    return chain.then(function () { backoff = 0; setStatus('synced'); })
      .catch(function (e) {
        if (e && e.status === 401) setStatus('error');
        else { backoff = Math.min((backoff || 5000) * 2, 120000); setStatus('offline'); }
      })
      .then(function () {
        running = false;
        if (again) { again = false; schedule(); }
      });
  }

  function schedule() {
    if (!getKey()) return;
    clearTimeout(timer);
    timer = setTimeout(cycle, backoff && status.state === 'offline' ? backoff : DEBOUNCE_MS);
  }

  function startPolling() {
    if (poll) return;
    poll = setInterval(function () { if (!document.hidden && getKey()) cycle(); }, POLL_MS);
    document.addEventListener('visibilitychange', function () { if (getKey()) { if (document.hidden) SG.flush(); else cycle(); } });
    global.addEventListener('pagehide', function () { if (getKey()) SG.flush(); });
    global.addEventListener('online', function () { backoff = 0; if (getKey()) cycle(); });
    global.addEventListener('focus', function () { if (getKey()) cycle(); });
  }

  var SG = {
    create: create,
    onStatus: function (fn) { statusFns.push(fn); try { fn(snapshot()); } catch (e) {} },
    status: snapshot,
    enabled: function () { return !!getKey(); },
    code: function () { var k = getKey(); return k ? k.replace(/(.{5})(?=.)/g, '$1 ') : ''; },
    linkUrl: function (path) {
      var k = getKey();
      return k ? global.location.origin + (path || global.location.pathname) + '#sync=' + k : '';
    },
    enable: function () {
      if (!getKey()) { if (!lsSet(KEY_STORE, randomKey())) throw new Error('This browser blocked saving the sync code.'); }
      for (var ns in stores) stores[ns]._markAllDirty();
      startPolling(); cycle();
    },
    link: function (input) {
      var k = normalise(input);
      if (!KEY_RE.test(k)) throw new Error('That code does not look right. It has 25 letters and numbers.');
      if (!lsSet(KEY_STORE, k)) throw new Error('This browser blocked saving the sync code.');
      for (var ns in stores) stores[ns]._markAllDirty();
      backoff = 0; startPolling(); cycle();
    },
    // Called on page load: opens a #sync=… link sent from another device.
    linkFromHash: function () {
      var h = global.location.hash || '';
      if (h.indexOf('#sync=') !== 0) return null;
      var k = normalise(h);
      try { global.history.replaceState(null, '', global.location.pathname + global.location.search); } catch (e) {}
      return KEY_RE.test(k) ? k : null;
    },
    unlink: function () { lsDel(KEY_STORE); clearTimeout(timer); setStatus('off'); },
    flush: function () { clearTimeout(timer); return cycle(); },
    now: function () { return now(); },
    start: function () { if (getKey()) { startPolling(); cycle(); } else setStatus('off'); },
  };
  global.SGSync = SG;
})(window);
