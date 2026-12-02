/* CM Inspect — permanent inspection history, planned frequencies and shared-store sync (v1.6.0)
   Uranium Plant · Engineering Department · Asset Health & Integrity

   - History: every issued inspection (PDF download) is stored permanently in the browser's IndexedDB,
     one record per checklist + asset tag + work order + date. Drafts are not touched.
   - Sync: optional. Pushes records to a team Google Sheet through the Apps Script in /server, pulls what
     colleagues issued. Works offline: records wait in the queue and go when the connection returns.
   - Plan: planned inspection frequency per asset (+ overdue list, route compliance).
   Nothing here changes how checklists are filled in or how drafts are stored. */
(function(){
  'use strict';
  var DAY = 86400000;
  var LS = { sync: 'cmi_sync', plan: 'cmi_plan', cmms: 'cmi_cmms', hfall: 'cmi_hist2' };

  function lsGet(k, d){ try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : d; } catch (e) { return d; } }
  function lsSet(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }

  /* ---------------- Store (IndexedDB with memory cache; localStorage fallback without photos) ---------------- */
  var cache = {}, db = null, listeners = [], demoPlan = null, demoIds = [];
  function emit(){ listeners.forEach(function(f){ try { f(); } catch (e) {} }); }
  var ready = new Promise(function(resolve){
    function fallback(){
      var a = lsGet(LS.hfall, []); a.forEach(function(r){ cache[r.id] = r; }); resolve('local');
    }
    try {
      if (!window.indexedDB) return fallback();
      var rq = indexedDB.open('cm-inspect-history', 1);
      rq.onupgradeneeded = function(){ rq.result.createObjectStore('records', { keyPath: 'id' }); };
      rq.onerror = fallback;
      rq.onsuccess = function(){
        db = rq.result;
        var all = db.transaction('records', 'readonly').objectStore('records').getAll();
        all.onsuccess = function(){ (all.result || []).forEach(function(r){ cache[r.id] = r; }); resolve('idb'); };
        all.onerror = fallback;
      };
    } catch (e) { fallback(); }
  });
  function persist(rec){
    return new Promise(function(res){
      if (db){
        try { var tx = db.transaction('records', 'readwrite'); tx.objectStore('records').put(rec); tx.oncomplete = function(){ res(true); }; tx.onerror = function(){ res(false); }; return; } catch (e) {}
      }
      var slim = Object.keys(cache).filter(function(k){ return !cache[k].demo; }).map(function(k){ return stripPhotos(cache[k]); });
      res(lsSet(LS.hfall, slim));
    });
  }
  function stripPhotos(r){ var c = JSON.parse(JSON.stringify(r)); (c.defects || []).forEach(function(d){ d.photos = []; d.nPhotos = (d.nPhotos || 0); }); return c; }

  /* ---------------- Record builder ---------------- */
  function cleanT(t){ try { return typeof cleanTitle === 'function' ? cleanTitle(t) : String(t || ''); } catch (e) { return String(t || ''); } }
  function normTag(t){ return String(t || '').trim().toUpperCase().replace(/\s+/g, ' '); }
  function assetKey(eqId, tag){ return eqId + '|' + (normTag(tag) || '-'); }
  function num(v){ var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : null; }

  function fromState(eq, st){
    var h = st.header || {}, tag = normTag(h.f_tag), date = h.f_date || new Date().toISOString().slice(0, 10);
    var health = null; try { health = typeof computeHealthScore === 'function' ? computeHealthScore(eq, st) : null; } catch (e) {}
    var counts = { total: 0, ok: 0, notok: 0, na: 0 }, defects = [], readings = [], thickness = [];
    (eq.sections || []).forEach(function(sec){
      var its = sec.items || [];
      its.forEach(function(it){
        var v = (st.items || {})[it.id]; counts.total++;
        if (v === 'ok') counts.ok++; else if (v === 'na') counts.na++;
        else if (v === 'notok'){
          counts.notok++;
          var ph = ((st.dphotos || {})[it.id] || []).slice(0, 6);
          defects.push({ id: it.id, sec: cleanT(sec.title), text: ((it.component ? it.component + ' — ' : '') + (it.checkpoint || it.label || '')).trim(),
            finding: (st.findings || {})[it.id] || '', action: (st.corrective || {})[it.id] || '', pr: (st.priority || {})[it.id] || '',
            t: ((st.ts || {})[it.id]) || st.savedAt || Date.now(), photos: ph, nPhotos: ph.length });
        }
      });
      (sec.readings || []).forEach(function(r){
        var val = (st.readings || {})[r.id];
        if (r.unit === 'mm'){
          if (val && typeof val === 'object' && num(val.current) !== null)
            thickness.push({ id: r.id, label: r.label, sec: cleanT(sec.title), current: num(val.current), previous: num(val.previous), previousDate: val.previousDate || '', min: num(val.minAllowable), nominal: num(val.nominal) });
        } else {
          var n = num(val && typeof val === 'object' ? val.current : val);
          if (n !== null) readings.push({ id: r.id, label: r.label, sec: cleanT(sec.title), unit: r.unit || '', v: n });
        }
      });
    });
    var verdict = counts.notok ? (health && (health.band === 'poor' || health.band === 'critical') ? 'NOT OK' : 'OK WITH DEFECTS') : (health && (health.band === 'poor' || health.band === 'critical') ? 'NOT OK' : 'OK');
    return {
      id: eq.id + '|' + (tag || '-') + '|' + (h.f_wo || '-') + '|' + date, asset: assetKey(eq.id, tag), eqId: eq.id, eqTitle: eq.title, cat: eq.category || '',
      tag: tag, wo: h.f_wo || '', date: date, by: h.f_checkby || '', review: h.f_reviewby || '', at: Date.now(),
      health: health ? { score: Math.round(health.score), band: health.band, label: health.label, worst: health.worst ? (health.worst.label + ' ' + health.worst.rating) : '' } : null,
      counts: counts, verdict: verdict, defects: defects, readings: readings, thickness: thickness,
      device: (sync.cfg().user || ''), v: '1.6.0'
    };
  }

  function add(rec){
    return ready.then(function(){
      var old = cache[rec.id];
      rec.sync = 'pending'; rec.rev = ((old && old.rev) || 0) + 1; rec.updatedAt = Date.now();
      if (old && old.remote) rec.remote = old.remote;
      cache[rec.id] = rec; emit();
      return persist(rec).then(function(){ return rec; });
    });
  }
  function mergeRemote(r){
    var old = cache[r.id];
    if (old && old.sync === 'pending' && (old.updatedAt || 0) >= (r.updatedAt || 0)) return false;       // keep local newer
    if (old && (old.updatedAt || 0) >= (r.updatedAt || 0) && old.sync === 'done') return false;
    // keep local photos if we already had them
    if (old && old.defects) (r.defects || []).forEach(function(d){ var od = old.defects.filter(function(x){ return x.id === d.id; })[0]; if (od && od.photos && od.photos.length && typeof od.photos[0] === 'string') d.photos = od.photos; });
    r.sync = 'done'; cache[r.id] = r; persist(r); return true;
  }
  function all(){ return Object.keys(cache).map(function(k){ return cache[k]; }).sort(function(a, b){ return (b.date + String(b.at)).localeCompare(a.date + String(a.at)); }); }
  function byAsset(){
    var m = {};
    all().forEach(function(r){ (m[r.asset] = m[r.asset] || []).push(r); });
    Object.keys(m).forEach(function(k){ m[k].sort(function(a, b){ return a.date.localeCompare(b.date) || (a.at - b.at); }); });
    return m;
  }

  /* ---------------- Defect lifecycle derived from the history chain ---------------- */
  // For each asset, walk inspections in date order: a defect item present in a later inspection is "carried";
  // absent (item rated OK / N/A) = closed on that inspection date. Returns open defects and closed durations.
  function defectLifecycle(){
    var open = [], closed = [], chains = byAsset();
    Object.keys(chains).forEach(function(k){
      var recs = chains[k], cur = {};
      recs.forEach(function(r, i){
        var now = {}; (r.defects || []).forEach(function(d){ now[d.id] = d; });
        Object.keys(now).forEach(function(id){ if (!cur[id]) cur[id] = { asset: k, rec: r, first: r.date, d: now[id], seen: [r.date] }; else { cur[id].d = now[id]; cur[id].seen.push(r.date); cur[id].rec = r; } });
        Object.keys(cur).forEach(function(id){ if (!now[id]){ closed.push({ asset: k, id: id, first: cur[id].first, closed: r.date, d: cur[id].d, rec: cur[id].rec }); delete cur[id]; } });
      });
      Object.keys(cur).forEach(function(id){ open.push(cur[id]); });
    });
    return { open: open, closed: closed };
  }

  /* ---------------- Plan: planned frequency per asset ---------------- */
  var FREQ_DEFAULT = { routes: 1, prestart: 1, safety: 7, lube: 7, rotating: 30, static: 90, ei: 90, genset: 30, mcrusher: 30, hme: 30 };
  function planGet(){ if (demoPlan) return demoPlan; var p = lsGet(LS.plan, null); if (!p || !p.items) p = { items: {}, updatedAt: 0, start: Date.now() }; if (!p.start) p.start = Date.now(); return p; }
  function planSave(p, who){ if (demoPlan) { emit(); return; } p.updatedAt = Date.now(); p.by = who || sync.cfg().user || ''; lsSet(LS.plan, p); emit(); sync.schedule(); }
  function planAdd(eqId, tag, freqDays, area){
    var p = planGet(), k = assetKey(eqId, tag);
    p.items[k] = { eqId: eqId, tag: normTag(tag), freq: Math.max(1, Math.round(freqDays) || 30), area: area || '', added: (p.items[k] && p.items[k].added) || Date.now() };
    planSave(p); return k;
  }
  function planRemove(k){ var p = planGet(); delete p.items[k]; planSave(p); }
  function planFromHistory(){
    var ch = byAsset(), p = planGet(), n = 0;
    Object.keys(ch).forEach(function(k){
      if (p.items[k]) return; var r = ch[k][0], f = FREQ_DEFAULT[r.cat] || 30;
      p.items[k] = { eqId: r.eqId, tag: r.tag, freq: f, area: '', added: Date.now() }; n++;
    });
    if (n) planSave(p); return n;
  }
  function planStatus(now, periodDays){
    now = now || Date.now(); periodDays = periodDays || 30;
    var p = planGet(), ch = byAsset(), rows = [], expected = 0, done = 0, onTime = 0, dueNow = 0, ovCount = 0;
    Object.keys(p.items).forEach(function(k){
      var it = p.items[k], recs = ch[k] || [], last = recs.length ? recs[recs.length - 1] : null;
      var lastT = last ? Date.parse(last.date) : null, base = lastT !== null && isFinite(lastT) ? lastT : (it.added || p.start);
      var due = base + it.freq * DAY, od = Math.max(0, Math.floor((now - due) / DAY));
      var status = lastT === null ? (now > due ? 'never-overdue' : 'never') : (now > due + DAY - 1 ? 'overdue' : (due - now <= DAY * Math.max(1, it.freq * 0.2) ? 'due-soon' : 'ok'));
      // route compliance over the period: periods of `freq` days inside the window, each needs >=1 inspection
      var winStart = now - periodDays * DAY, startFrom = Math.max(winStart, it.added || p.start), slots = Math.floor((now - startFrom) / (it.freq * DAY));
      var inWin = recs.filter(function(r){ var t = Date.parse(r.date); return isFinite(t) && t >= startFrom - DAY && t <= now + DAY; }).map(function(r){ return Date.parse(r.date); });
      var hit = 0; for (var s = 0; s < slots; s++){ var a = startFrom + s * it.freq * DAY - DAY, b = a + it.freq * DAY + DAY; if (inWin.some(function(t){ return t >= a && t <= b; })) hit++; }
      expected += slots; done += hit; if (slots) onTime += hit;
      if (status === 'overdue' || status === 'never-overdue') ovCount++;
      rows.push({ key: k, eqId: it.eqId, tag: it.tag, area: it.area, freq: it.freq, last: last ? last.date : '', lastRec: last, due: due, overdueDays: od, status: status, health: last && last.health ? last.health.score : null, slots: slots, hit: hit });
    });
    rows.sort(function(a, b){ var o = { 'never-overdue': 0, overdue: 0, 'due-soon': 1, never: 2, ok: 3 }; return (o[a.status] - o[b.status]) || (b.overdueDays - a.overdueDays); });
    return { rows: rows, planned: rows.length, overdue: ovCount, compliance: expected ? Math.round(done / expected * 100) : null, expected: expected, done: done, periodDays: periodDays };
  }

  /* ---------------- CMMS links ---------------- */
  function baseUrl(){ var u = location.origin + location.pathname; return u.replace(/index\.html$/, ''); }
  function link(eqId, tag, wo, by){
    var q = ['c=' + encodeURIComponent(eqId)]; if (tag) q.push('tag=' + encodeURIComponent(tag)); if (wo) q.push('wo=' + encodeURIComponent(wo)); if (by) q.push('by=' + encodeURIComponent(by));
    return baseUrl() + '?' + q.join('&');
  }
  function cmmsOpenUrl(wo){ var t = (lsGet(LS.cmms, {}) || {}).tpl; return t && wo ? t.replace(/\{wo\}/gi, encodeURIComponent(wo)) : ''; }

  /* ---------------- Shared-store sync ---------------- */
  var sync = (function(){
    var timer = null, busy = false, st = { state: 'off', msg: '', last: lsGet('cmi_sync_last', 0), err: '' };
    function cfg(){ var c = lsGet(LS.sync, {}) || {}; return { url: (c.url || '').trim(), key: (c.key || '').trim(), user: (c.user || '').trim() }; }
    function save(c){ lsSet(LS.sync, c); emit(); }
    function configured(){ var c = cfg(); return !!(c.url && c.key); }
    function pendingCount(){ return all().filter(function(r){ return r.sync === 'pending' && !r.demo; }).length; }
    function req(action, payload, method){
      var c = cfg();
      if (method === 'GET'){
        var q = 'action=' + encodeURIComponent(action) + '&key=' + encodeURIComponent(c.key) + '&user=' + encodeURIComponent(c.user) + (payload && payload.since !== undefined ? '&since=' + payload.since : '') + (payload && payload.fid ? '&fid=' + encodeURIComponent(payload.fid) : '');
        return fetch(c.url + (c.url.indexOf('?') < 0 ? '?' : '&') + q).then(parse);
      }
      var body = JSON.stringify(Object.assign({ action: action, key: c.key, user: c.user }, payload || {}));
      return fetch(c.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body }).then(parse);
    }
    function parse(r){ return r.text().then(function(t){ var j; try { j = JSON.parse(t); } catch (e) { throw new Error('Unexpected reply — check the web-app URL (it must end in /exec) and that access is set to "Anyone".'); } if (!j.ok) throw new Error(j.error || 'Rejected by the server'); return j; }); }
    function test(){ return req('ping', {}, 'GET'); }
    function push(){
      var pend = all().filter(function(r){ return r.sync === 'pending' && !r.demo; }), chain = Promise.resolve(0);
      pend.forEach(function(r){
        chain = chain.then(function(n){
          return req('push', { record: r }, 'POST').then(function(j){
            var cur = cache[r.id]; if (cur && cur.rev === r.rev){ cur.sync = 'done'; cur.remote = { fids: j.photos || {} }; persist(cur); } return n + 1;
          });
        });
      });
      return chain;
    }
    function pushPlan(){
      var p = planGet(); if (!p.updatedAt || p.synced === p.updatedAt) return Promise.resolve(0);
      return req('planPush', { plan: p }, 'POST').then(function(){ p.synced = p.updatedAt; lsSet(LS.plan, p); return 1; });
    }
    function pull(){
      var since = lsGet('cmi_sync_since', 0);
      return req('pull', { since: since }, 'GET').then(function(j){
        var n = 0; (j.records || []).forEach(function(r){ if (mergeRemote(r)) n++; });
        if (j.plan && j.plan.items && (j.plan.updatedAt || 0) > (planGet().updatedAt || 0)){ j.plan.synced = j.plan.updatedAt; lsSet(LS.plan, j.plan); n++; }
        lsSet('cmi_sync_since', Math.max(0, (j.serverTime || Date.now()) - 60000));
        return { n: n, total: j.total };
      });
    }
    function now(){
      if (!configured()) return Promise.reject(new Error('Not configured'));
      if (busy) return Promise.resolve('busy');
      busy = true; st.state = 'syncing'; st.err = ''; emit();
      return ready.then(push).then(pushPlan).then(pull).then(function(r){
        st.state = 'ok'; st.last = Date.now(); lsSet('cmi_sync_last', st.last); st.msg = r.n + ' update(s) received'; busy = false; emit(); return r;
      }).catch(function(e){ busy = false; st.state = navigator.onLine === false ? 'offline' : 'error'; st.err = e.message || String(e); emit(); throw e; });
    }
    function schedule(){ if (!configured()) return; clearTimeout(timer); timer = setTimeout(function(){ now().catch(function(){}); }, 1500); }
    function photo(fid){ return req('photo', { fid: fid }, 'GET').then(function(j){ return j.data; }); }
    function backupNow(){ return req('backupNow', {}, 'POST'); }
    window.addEventListener('online', schedule);
    setInterval(function(){ if (configured() && document.visibilityState === 'visible') now().catch(function(){}); }, 300000);
    return { cfg: cfg, save: save, configured: configured, pendingCount: pendingCount, test: test, now: now, schedule: schedule, status: function(){ return st; }, photo: photo, backupNow: backupNow };
  })();

  /* ---------------- Export / import ---------------- */
  function exportJson(){ return JSON.stringify({ app: 'CM Inspect', kind: 'history', exported: new Date().toISOString(), records: all().filter(function(r){ return !r.demo; }), plan: planGet() }); }
  function importJson(txt){
    var j = JSON.parse(txt), n = 0; if (!j || !Array.isArray(j.records)) throw new Error('Not a CM Inspect history file');
    return ready.then(function(){ j.records.forEach(function(r){ if (r && r.id && !cache[r.id]){ r.sync = 'pending'; cache[r.id] = r; persist(r); n++; } }); emit(); sync.schedule(); return n; });
  }

  function setDemo(recs, plan){ clearDemo(); recs.forEach(function(r){ r.demo = true; r.sync = 'demo'; cache[r.id] = r; demoIds.push(r.id); }); demoPlan = plan; emit(); }
  function clearDemo(){ demoIds.forEach(function(i){ delete cache[i]; }); demoIds = []; demoPlan = null; emit(); }
  function isDemo(){ return !!demoPlan; }

  window.CMIHist = {
    setDemo: setDemo, clearDemo: clearDemo, isDemo: isDemo,
    ready: ready, fromState: fromState, add: add, all: all, byAsset: byAsset, lifecycle: defectLifecycle, assetKey: assetKey, normTag: normTag,
    plan: { get: planGet, add: planAdd, remove: planRemove, fromHistory: planFromHistory, status: planStatus, FREQ_DEFAULT: FREQ_DEFAULT },
    link: link, baseUrl: baseUrl, cmmsOpenUrl: cmmsOpenUrl, cmmsCfg: function(){ return lsGet(LS.cmms, {}) || {}; }, cmmsSave: function(c){ lsSet(LS.cmms, c); emit(); },
    sync: sync, exportJson: exportJson, importJson: importJson, onChange: function(f){ listeners.push(f); }, _cache: cache
  };

  /* Record every issued inspection. app.js calls this right after the PDF is saved. */
  window.cmiRecordIssued = function(eq, st){
    try { return add(fromState(eq, JSON.parse(JSON.stringify(st)))).then(function(rec){ sync.schedule(); return rec; }); } catch (e) { console.error(e); return Promise.resolve(null); }
  };
})();
