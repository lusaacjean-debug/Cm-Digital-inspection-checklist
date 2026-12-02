/**
 * CM Inspect — shared data store (Google Apps Script, bound to a Google Sheet)
 * Uranium Plant · Engineering Department · Asset Health & Integrity
 * Version 1.6.0
 *
 * WHAT IT DOES
 *  - Receives issued inspections from CM Inspect on each phone / PC and stores them in this Sheet.
 *  - Gives every device the inspections issued by the others (shared history, one source of truth).
 *  - Keeps a Log sheet: who pushed / changed what, and when (append-only, never edited by the app).
 *  - Saves defect photos to a private Drive folder.
 *  - Makes a daily backup copy of the whole Sheet in Drive and keeps the last 30.
 *
 * SETUP (once, about 10 minutes — see docs/SHARED_STORE_SETUP.md)
 *  1. Create a new Google Sheet. Extensions > Apps Script. Paste this whole file. Save.
 *  2. Change TEAM_KEY below to your own secret (12+ characters).
 *  3. Run the function  setup  once (accept the permissions).
 *  4. Deploy > New deployment > Web app. Execute as: Me.  Who has access: Anyone.  Copy the /exec URL.
 *  5. In CM Inspect: Management dashboard > Team & links > paste URL + team key + your name > Test connection.
 *
 * SECURITY — be clear about what this is: the URL is public but useless without the team key; every request
 * is checked against TEAM_KEY. Anyone who knows the key can read and write. Treat it like a shared password,
 * change it when someone leaves, and do not put it in the public GitHub repository. User names in the Log are
 * typed by the user, not verified.
 */

var TEAM_KEY = 'CHANGE-THIS-TO-YOUR-OWN-SECRET';
var VERSION = '1.6.0';
var BACKUP_KEEP = 30;
var PHOTO_FOLDER = 'CM Inspect Photos';
var BACKUP_FOLDER = 'CM Inspect Backups';
var SHEETS = {
  Records: ['id', 'asset', 'eqId', 'tag', 'wo', 'date', 'by', 'health', 'verdict', 'defects', 'updatedAt', 'rev', 'j1', 'j2', 'j3', 'j4'],
  Plan: ['updatedAt', 'by', 'json'],
  Log: ['time', 'user', 'action', 'record', 'detail']
};
var CELL = 45000;

/* ---------- entry points ---------- */
function doGet(e){ return respond_(function(){ return route_((e && e.parameter) || {}, null); }); }
function doPost(e){
  return respond_(function(){
    var body = {}; try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (x) { throw new Error('Bad request'); }
    return route_(body, body);
  });
}
function respond_(fn){
  var out;
  try { out = fn(); out.ok = true; out.version = VERSION; } catch (err) { out = { ok: false, error: String(err && err.message ? err.message : err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
function same_(a, b){ a = String(a || ''); b = String(b || ''); if (a.length !== b.length) return false; var r = 0; for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }

function route_(p, body){
  if (TEAM_KEY === 'CHANGE-THIS-TO-YOUR-OWN-SECRET' || String(TEAM_KEY).length < 12) throw new Error('Server not set up: edit TEAM_KEY in the script (12+ characters), save and redeploy.');
  if (!same_(p.key, TEAM_KEY)) { try { log_('?', 'DENIED', '', 'wrong key'); } catch (x) {} throw new Error('Wrong team key'); }
  var user = String(p.user || 'unknown').slice(0, 60), a = p.action;
  ensureSheets_();
  if (a === 'ping') return { server: 'CM Inspect shared store', time: Date.now(), records: Math.max(0, sheet_('Records').getLastRow() - 1) };
  if (a === 'push') return push_(user, body.record);
  if (a === 'planPush') return planPush_(user, body.plan);
  if (a === 'pull') return pull_(Number(p.since) || 0);
  if (a === 'photo') return photo_(p.fid);
  if (a === 'backupNow') { var n = dailyBackup(); return { backup: n }; }
  throw new Error('Unknown action');
}

/* ---------- sheets ---------- */
function ss_(){ return SpreadsheetApp.getActiveSpreadsheet(); }
function sheet_(name){ return ss_().getSheetByName(name); }
function ensureSheets_(){
  Object.keys(SHEETS).forEach(function(n){
    var s = sheet_(n);
    if (!s){ s = ss_().insertSheet(n); s.getRange(1, 1, 1, SHEETS[n].length).setValues([SHEETS[n]]); s.setFrozenRows(1); }
  });
}
function log_(user, action, rec, detail){ sheet_('Log').appendRow([new Date().toISOString(), user, action, rec || '', String(detail || '').slice(0, 900)]); }

/* ---------- records ---------- */
function findRow_(id){
  var s = sheet_('Records'), last = s.getLastRow(); if (last < 2) return 0;
  var ids = s.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) if (ids[i][0] === id) return i + 2;
  return 0;
}
function readJson_(row){
  var v = sheet_('Records').getRange(row, 13, 1, 4).getValues()[0];
  return JSON.parse(v.join('') || '{}');
}
function photoFolder_(){ return folder_(PHOTO_FOLDER); }
function folder_(name){ var it = DriveApp.getFoldersByName(name); return it.hasNext() ? it.next() : DriveApp.createFolder(name); }

function push_(user, rec){
  if (!rec || !rec.id) throw new Error('No record');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var photos = {}, safeId = String(rec.id).replace(/[^A-Za-z0-9_-]+/g, '_').slice(0, 80);
    (rec.defects || []).forEach(function(d){
      var ids = [];
      (d.photos || []).forEach(function(ph, i){
        if (typeof ph === 'string' && ph.indexOf('data:image') === 0){
          var b64 = ph.split(',')[1], blob = Utilities.newBlob(Utilities.base64Decode(b64), 'image/jpeg', safeId + '__' + d.id + '__' + (i + 1) + '.jpg');
          ids.push(photoFolder_().createFile(blob).getId());
        } else if (ph && ph.fid) ids.push(ph.fid);
      });
      d.photos = ids.map(function(f){ return { fid: f }; }); d.nPhotos = ids.length; photos[d.id] = ids;
    });
    rec.sync = 'done'; rec.remote = undefined; rec.by = rec.by || user;
    var json = JSON.stringify(rec); if (json.length > CELL * 4) throw new Error('Record too large');
    var parts = []; for (var i = 0; i < 4; i++) parts.push(json.slice(i * CELL, (i + 1) * CELL));
    var row = findRow_(rec.id), now = Date.now(), s = sheet_('Records'), prev = null, action = 'CREATE', detail = '';
    if (row){ prev = readJson_(row); action = 'UPDATE'; detail = diff_(prev, rec); }
    else detail = (rec.counts ? rec.counts.notok + ' defect(s)' : '') + (rec.health ? ', health ' + rec.health.score : '') + ', verdict ' + rec.verdict;
    var line = [rec.id, rec.asset, rec.eqId, rec.tag, rec.wo, rec.date, rec.by, rec.health ? rec.health.score : '', rec.verdict, rec.counts ? rec.counts.notok : '', now, (prev && prev.rev ? prev.rev : 0) + 1].concat(parts);
    if (row) s.getRange(row, 1, 1, line.length).setValues([line]); else s.appendRow(line);
    log_(user, action, rec.id, detail);
    return { photos: photos, updatedAt: now };
  } finally { lock.releaseLock(); }
}
function diff_(a, b){
  var out = [];
  if ((a.health && a.health.score) !== (b.health && b.health.score)) out.push('health ' + (a.health ? a.health.score : '-') + ' -> ' + (b.health ? b.health.score : '-'));
  if ((a.counts && a.counts.notok) !== (b.counts && b.counts.notok)) out.push('defects ' + (a.counts ? a.counts.notok : 0) + ' -> ' + (b.counts ? b.counts.notok : 0));
  if (a.verdict !== b.verdict) out.push('verdict ' + a.verdict + ' -> ' + b.verdict);
  if (a.by !== b.by) out.push('inspector ' + a.by + ' -> ' + b.by);
  return out.length ? out.join('; ') : 're-issued, no change in result';
}
function pull_(since){
  var s = sheet_('Records'), last = s.getLastRow(), out = [];
  if (last >= 2){
    var data = s.getRange(2, 1, last - 1, 16).getValues();
    data.forEach(function(r){
      if (Number(r[10]) > since){ try { var j = JSON.parse(r.slice(12, 16).join('')); j.updatedAt = Number(r[10]); j.rev = Number(r[11]); j.sync = 'done'; out.push(j); } catch (x) {} }
    });
  }
  var pl = sheet_('Plan'), plan = null;
  if (pl.getLastRow() >= 2){ var v = pl.getRange(2, 1, 1, 3).getValues()[0]; try { plan = JSON.parse(v[2]); plan.updatedAt = Number(v[0]); } catch (x) {} }
  return { records: out, plan: plan, serverTime: Date.now(), total: Math.max(0, last - 1) };
}
function planPush_(user, plan){
  if (!plan || !plan.items) throw new Error('No plan');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var pl = sheet_('Plan'), before = null, n0 = 0, n1 = Object.keys(plan.items).length;
    if (pl.getLastRow() >= 2){ try { before = JSON.parse(pl.getRange(2, 3).getValue()); n0 = Object.keys(before.items || {}).length; } catch (x) {} }
    var now = Date.now(), json = JSON.stringify(plan);
    if (json.length > CELL) throw new Error('Plan too large');
    if (pl.getLastRow() >= 2) pl.getRange(2, 1, 1, 3).setValues([[now, user, json]]); else pl.appendRow([now, user, json]);
    var changes = [];
    Object.keys(plan.items).forEach(function(k){ var o = before && before.items && before.items[k], n = plan.items[k]; if (!o) changes.push('+' + k + ' every ' + n.freq + 'd'); else if (o.freq !== n.freq) changes.push(k + ' ' + o.freq + 'd -> ' + n.freq + 'd'); });
    if (before && before.items) Object.keys(before.items).forEach(function(k){ if (!plan.items[k]) changes.push('-' + k); });
    log_(user, 'PLAN', '', 'items ' + n0 + ' -> ' + n1 + (changes.length ? ': ' + changes.slice(0, 12).join('; ') : ''));
    return { updatedAt: now };
  } finally { lock.releaseLock(); }
}
function photo_(fid){
  if (!fid) throw new Error('No photo id');
  var f = DriveApp.getFileById(fid), ok = false, par = f.getParents();
  while (par.hasNext()) if (par.next().getName() === PHOTO_FOLDER) ok = true;
  if (!ok) throw new Error('Not a CM Inspect photo');
  return { data: 'data:image/jpeg;base64,' + Utilities.base64Encode(f.getBlob().getBytes()) };
}

/* ---------- setup and daily backup ---------- */
function setup(){
  if (TEAM_KEY === 'CHANGE-THIS-TO-YOUR-OWN-SECRET' || String(TEAM_KEY).length < 12) throw new Error('First change TEAM_KEY at the top of the script (12+ characters), then run setup again.');
  ensureSheets_(); photoFolder_(); folder_(BACKUP_FOLDER);
  ScriptApp.getProjectTriggers().forEach(function(t){ if (t.getHandlerFunction() === 'dailyBackup') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('dailyBackup').timeBased().everyDays(1).atHour(2).create();
  log_('setup', 'SETUP', '', 'sheets, folders and daily backup trigger (02:00) created');
  return 'Setup complete. Now deploy as a Web app.';
}
function dailyBackup(){
  var file = DriveApp.getFileById(ss_().getId()), folder = folder_(BACKUP_FOLDER);
  var stamp = Utilities.formatDate(new Date(), 'UTC', 'yyyy-MM-dd_HHmm'), name = 'CM Inspect backup ' + stamp;
  file.makeCopy(name, folder);
  var files = [], it = folder.getFiles();
  while (it.hasNext()) { var f = it.next(); if (String(f.getName()).indexOf('CM Inspect backup ') === 0) files.push({ f: f, n: f.getName() }); }
  files.sort(function(a, b){ return a.n < b.n ? 1 : -1; });
  for (var i = BACKUP_KEEP; i < files.length; i++) files[i].f.setTrashed(true);
  log_('system', 'BACKUP', '', name + ' (kept ' + Math.min(files.length, BACKUP_KEEP) + ')');
  return name;
}
