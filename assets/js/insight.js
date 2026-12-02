/* CM Inspect — dashboard tabs: Plan & compliance · Asset history · Team & links (v1.6.0)
   Renders into #dkExt, next to the one-page Overview (dashboard.js), which is not changed. */
(function(){
  'use strict';
  var H = null, tab = 'ov', selAsset = '', selReading = '', histFilter = '', planPeriod = 30, flash = '';
  var photoCache = {};

  /* ---------------- Text (EN / FR / PT) ---------------- */
  var D = {
    en: { t_ov: 'Overview', t_plan: 'Plan & compliance', t_hist: 'Asset history', t_team: 'Team & links',
      pl_planned: 'Planned assets', pl_planned_s: 'with a set frequency', pl_over: 'Overdue', pl_over_s: '{p}% of the plan', pl_comp: 'Route compliance', pl_comp_s: '{d} of {e} due inspections done, last {n} days', pl_soon: 'Due soon', pl_soon_s: 'inside 20% of the interval',
      pl_list: 'Overdue and due-soon list', pl_none: 'Nothing planned yet. Add the assets and how often each must be inspected below, or press "Plan every inspected asset".',
      h_asset: 'Asset', h_area: 'Area', h_freq: 'Every', h_last: 'Last done', h_due: 'Due', h_late: 'Late', h_health: 'Health', h_status: 'Status', h_insp: 'Inspections', h_trend: 'Trend', h_open: 'Open defects', h_wo: 'Work order', h_by: 'Inspector', h_ver: 'Result', h_def: 'Defects', h_sync: 'Store', h_date: 'Date',
      st_overdue: 'OVERDUE', st_never: 'NEVER DONE', st_soon: 'DUE SOON', st_ok: 'On schedule', days: 'd', never: 'never',
      add_h: 'Add to the plan', add_chk: 'Checklist', add_tag: 'Asset tag', add_freq: 'Frequency', add_area: 'Area (optional)', add_btn: 'Add', add_all: 'Plan every inspected asset', add_csv: 'Import plan from CSV', add_csv_h: 'Columns: tag, checklist id or title, every N days, area. One asset per line.', add_csv_go: 'Import lines', remove: 'Remove',
      f1: 'Daily', f7: 'Weekly', f14: 'Every 2 weeks', f30: 'Monthly', f90: 'Quarterly', f180: 'Every 6 months', f365: 'Yearly',
      hi_empty: 'No issued inspections yet. Every time a PDF is downloaded, the inspection is stored here permanently — readings, thickness, health and defects — so each asset builds its own history. Press the button to see how it will look.',
      hi_demo: 'Show example history', hi_demo_bar: 'EXAMPLE DATA — not your inspections, not saved.', hi_demo_off: 'Hide example',
      hi_list: 'Assets with history', hi_back: 'All assets', hi_health: 'Health over time', hi_thick: 'Wall thickness over time', hi_read: 'Reading over time', hi_defects: 'Defects across inspections', hi_recs: 'Inspections issued',
      hi_rate: 'Corrosion rate', hi_rul: 'Remaining life', hi_min: 'minimum allowable', hi_stable: 'no measurable loss', hi_few: 'Needs two readings for a trend.',
      d_open: 'OPEN', d_closed: 'closed', d_first: 'first seen', d_for: 'open for {n} d', d_took: 'closed after {n} d', d_photo: 'Photo evidence', d_nophoto: 'no photo',
      hi_filter: 'Filter by tag or name', hi_pick: 'Reading', exp_json: 'Export history (JSON)', exp_csv: 'Export history (CSV)', imp_json: 'Import history file',
      tm_sync: 'Shared store', tm_url: 'Web-app URL (ends in /exec)', tm_key: 'Team key', tm_user: 'Your name (appears in the change log)', tm_save: 'Save', tm_test: 'Test connection', tm_now: 'Sync now', tm_backup: 'Back up now',
      tm_off: 'Not connected — everything stays on this device. You can still use CM Inspect normally.', tm_ok: 'Connected', tm_pending: '{n} inspection(s) waiting to upload', tm_last: 'Last sync {t}', tm_none: 'Nothing waiting', tm_busy: 'Syncing…', tm_err: 'Problem: {e}',
      tm_saved: 'Saved', tm_testok: 'Connection OK — {n} record(s) in the shared store.', tm_syncok: 'Synced — {n} update(s) received.', tm_bk: 'Backup created: {n}',
      lk_h: 'Link any CMMS to a checklist', lk_chk: 'Checklist', lk_tag: 'Asset tag', lk_wo: 'Work order no.', lk_by: 'Inspector (optional)', lk_out: 'Link to paste into the work order', lk_copy: 'Copy link', lk_copied: 'Copied',
      lk_help: 'Works with any CMMS or EAM that can hold a hyperlink, a URL field, a note or a QR code on a work order or PM task (Pronto, SAP PM, Maximo, Infor, Fiix, UpKeep, spreadsheets). The link opens this checklist with the tag and work order already filled in.',
      lk_bulk: 'Bulk links (CSV)', lk_bulk_h: 'One line per asset: tag, checklist id or title, work order (optional).', lk_bulk_go: 'Build CSV', lk_tpl: 'Open the work order in your CMMS from the history', lk_tpl_h: 'Paste your CMMS work-order address and put {wo} where the number goes, e.g. https://cmms.example.com/workorder/{wo}', lk_tpl_save: 'Save',
      lk_dl: 'Download CSV', cp_none: 'Nothing found for that line' },
    fr: { t_ov: 'Vue d’ensemble', t_plan: 'Plan et conformité', t_hist: 'Historique actif', t_team: 'Équipe et liens',
      pl_planned: 'Actifs planifiés', pl_planned_s: 'avec fréquence définie', pl_over: 'En retard', pl_over_s: '{p} % du plan', pl_comp: 'Conformité des tournées', pl_comp_s: '{d} sur {e} inspections dues faites, {n} derniers jours', pl_soon: 'À échéance proche', pl_soon_s: 'dans les 20 % de l’intervalle',
      pl_list: 'Liste des retards et échéances proches', pl_none: 'Rien de planifié. Ajoutez les actifs et la fréquence d’inspection ci-dessous, ou appuyez sur « Planifier tous les actifs inspectés ».',
      h_asset: 'Actif', h_area: 'Zone', h_freq: 'Tous les', h_last: 'Dernière fois', h_due: 'Échéance', h_late: 'Retard', h_health: 'Santé', h_status: 'Statut', h_insp: 'Inspections', h_trend: 'Tendance', h_open: 'Défauts ouverts', h_wo: 'Ordre de travail', h_by: 'Inspecteur', h_ver: 'Résultat', h_def: 'Défauts', h_sync: 'Base', h_date: 'Date',
      st_overdue: 'EN RETARD', st_never: 'JAMAIS FAIT', st_soon: 'ÉCHÉANCE PROCHE', st_ok: 'Dans les temps', days: 'j', never: 'jamais',
      add_h: 'Ajouter au plan', add_chk: 'Check-list', add_tag: 'Repère de l’actif', add_freq: 'Fréquence', add_area: 'Zone (facultatif)', add_btn: 'Ajouter', add_all: 'Planifier tous les actifs inspectés', add_csv: 'Importer le plan (CSV)', add_csv_h: 'Colonnes : repère, id ou titre de la check-list, tous les N jours, zone. Un actif par ligne.', add_csv_go: 'Importer', remove: 'Retirer',
      f1: 'Quotidienne', f7: 'Hebdomadaire', f14: 'Toutes les 2 semaines', f30: 'Mensuelle', f90: 'Trimestrielle', f180: 'Semestrielle', f365: 'Annuelle',
      hi_empty: 'Aucune inspection émise pour l’instant. À chaque téléchargement de PDF, l’inspection est conservée ici de façon permanente (mesures, épaisseurs, santé, défauts) : chaque actif construit son historique. Appuyez sur le bouton pour voir le rendu.',
      hi_demo: 'Afficher un historique exemple', hi_demo_bar: 'DONNÉES EXEMPLE — pas vos inspections, non enregistrées.', hi_demo_off: 'Masquer l’exemple',
      hi_list: 'Actifs avec historique', hi_back: 'Tous les actifs', hi_health: 'Santé dans le temps', hi_thick: 'Épaisseur de paroi dans le temps', hi_read: 'Mesure dans le temps', hi_defects: 'Défauts d’une inspection à l’autre', hi_recs: 'Inspections émises',
      hi_rate: 'Vitesse de corrosion', hi_rul: 'Durée de vie restante', hi_min: 'minimum admissible', hi_stable: 'aucune perte mesurable', hi_few: 'Deux mesures nécessaires pour une tendance.',
      d_open: 'OUVERT', d_closed: 'fermé', d_first: 'vu le', d_for: 'ouvert depuis {n} j', d_took: 'fermé après {n} j', d_photo: 'Preuve photo', d_nophoto: 'pas de photo',
      hi_filter: 'Filtrer par repère ou nom', hi_pick: 'Mesure', exp_json: 'Exporter l’historique (JSON)', exp_csv: 'Exporter l’historique (CSV)', imp_json: 'Importer un fichier d’historique',
      tm_sync: 'Base partagée', tm_url: 'URL de l’application web (finit par /exec)', tm_key: 'Clé d’équipe', tm_user: 'Votre nom (apparaît dans le journal)', tm_save: 'Enregistrer', tm_test: 'Tester la connexion', tm_now: 'Synchroniser', tm_backup: 'Sauvegarder maintenant',
      tm_off: 'Non connecté — tout reste sur cet appareil. CM Inspect fonctionne normalement.', tm_ok: 'Connecté', tm_pending: '{n} inspection(s) en attente d’envoi', tm_last: 'Dernière synchro {t}', tm_none: 'Rien en attente', tm_busy: 'Synchronisation…', tm_err: 'Problème : {e}',
      tm_saved: 'Enregistré', tm_testok: 'Connexion OK — {n} enregistrement(s) dans la base.', tm_syncok: 'Synchronisé — {n} mise(s) à jour reçue(s).', tm_bk: 'Sauvegarde créée : {n}',
      lk_h: 'Relier n’importe quelle GMAO à une check-list', lk_chk: 'Check-list', lk_tag: 'Repère de l’actif', lk_wo: 'N° d’ordre de travail', lk_by: 'Inspecteur (facultatif)', lk_out: 'Lien à coller dans l’ordre de travail', lk_copy: 'Copier le lien', lk_copied: 'Copié',
      lk_help: 'Fonctionne avec toute GMAO ou EAM pouvant contenir un lien, un champ URL, une note ou un code QR sur un ordre de travail (Pronto, SAP PM, Maximo, Infor, Fiix, UpKeep, tableurs). Le lien ouvre cette check-list avec le repère et l’OT déjà remplis.',
      lk_bulk: 'Liens en masse (CSV)', lk_bulk_h: 'Une ligne par actif : repère, id ou titre de la check-list, OT (facultatif).', lk_bulk_go: 'Créer le CSV', lk_tpl: 'Ouvrir l’OT dans votre GMAO depuis l’historique', lk_tpl_h: 'Collez l’adresse d’un OT de votre GMAO en mettant {wo} à la place du numéro, ex. https://gmao.exemple.com/ot/{wo}', lk_tpl_save: 'Enregistrer',
      lk_dl: 'Télécharger le CSV', cp_none: 'Rien trouvé pour cette ligne' },
    pt: { t_ov: 'Visão geral', t_plan: 'Plano e conformidade', t_hist: 'Histórico do ativo', t_team: 'Equipa e ligações',
      pl_planned: 'Ativos planeados', pl_planned_s: 'com frequência definida', pl_over: 'Em atraso', pl_over_s: '{p}% do plano', pl_comp: 'Conformidade das rondas', pl_comp_s: '{d} de {e} inspeções devidas feitas, últimos {n} dias', pl_soon: 'Vence em breve', pl_soon_s: 'nos 20% finais do intervalo',
      pl_list: 'Lista de atrasos e vencimentos próximos', pl_none: 'Nada planeado. Adicione os ativos e a frequência de inspeção abaixo, ou prima «Planear todos os ativos inspecionados».',
      h_asset: 'Ativo', h_area: 'Área', h_freq: 'A cada', h_last: 'Última vez', h_due: 'Vencimento', h_late: 'Atraso', h_health: 'Saúde', h_status: 'Estado', h_insp: 'Inspeções', h_trend: 'Tendência', h_open: 'Defeitos abertos', h_wo: 'Ordem de trabalho', h_by: 'Inspetor', h_ver: 'Resultado', h_def: 'Defeitos', h_sync: 'Base', h_date: 'Data',
      st_overdue: 'EM ATRASO', st_never: 'NUNCA FEITO', st_soon: 'VENCE EM BREVE', st_ok: 'Dentro do prazo', days: 'd', never: 'nunca',
      add_h: 'Adicionar ao plano', add_chk: 'Checklist', add_tag: 'Etiqueta do ativo', add_freq: 'Frequência', add_area: 'Área (opcional)', add_btn: 'Adicionar', add_all: 'Planear todos os ativos inspecionados', add_csv: 'Importar plano (CSV)', add_csv_h: 'Colunas: etiqueta, id ou título da checklist, a cada N dias, área. Um ativo por linha.', add_csv_go: 'Importar', remove: 'Remover',
      f1: 'Diária', f7: 'Semanal', f14: 'De 2 em 2 semanas', f30: 'Mensal', f90: 'Trimestral', f180: 'Semestral', f365: 'Anual',
      hi_empty: 'Ainda sem inspeções emitidas. Cada vez que um PDF é descarregado, a inspeção fica aqui guardada de forma permanente (leituras, espessuras, saúde, defeitos): cada ativo constrói o seu histórico. Prima o botão para ver o aspeto.',
      hi_demo: 'Mostrar histórico de exemplo', hi_demo_bar: 'DADOS DE EXEMPLO — não são as suas inspeções, não são guardados.', hi_demo_off: 'Ocultar exemplo',
      hi_list: 'Ativos com histórico', hi_back: 'Todos os ativos', hi_health: 'Saúde ao longo do tempo', hi_thick: 'Espessura de parede ao longo do tempo', hi_read: 'Leitura ao longo do tempo', hi_defects: 'Defeitos ao longo das inspeções', hi_recs: 'Inspeções emitidas',
      hi_rate: 'Taxa de corrosão', hi_rul: 'Vida restante', hi_min: 'mínimo admissível', hi_stable: 'sem perda mensurável', hi_few: 'São precisas duas leituras para uma tendência.',
      d_open: 'ABERTO', d_closed: 'fechado', d_first: 'visto em', d_for: 'aberto há {n} d', d_took: 'fechado após {n} d', d_photo: 'Prova fotográfica', d_nophoto: 'sem foto',
      hi_filter: 'Filtrar por etiqueta ou nome', hi_pick: 'Leitura', exp_json: 'Exportar histórico (JSON)', exp_csv: 'Exportar histórico (CSV)', imp_json: 'Importar ficheiro de histórico',
      tm_sync: 'Base partilhada', tm_url: 'URL da aplicação web (termina em /exec)', tm_key: 'Chave da equipa', tm_user: 'O seu nome (aparece no registo)', tm_save: 'Guardar', tm_test: 'Testar ligação', tm_now: 'Sincronizar', tm_backup: 'Fazer c\u00f3pia de seguran\u00e7a',
      tm_off: 'Sem ligação — tudo fica neste dispositivo. O CM Inspect funciona normalmente.', tm_ok: 'Ligado', tm_pending: '{n} inspeção(ões) a aguardar envio', tm_last: 'Última sincronização {t}', tm_none: 'Nada em espera', tm_busy: 'A sincronizar…', tm_err: 'Problema: {e}',
      tm_saved: 'Guardado', tm_testok: 'Ligação OK — {n} registo(s) na base.', tm_syncok: 'Sincronizado — {n} atualização(ões) recebida(s).', tm_bk: 'Cópia criada: {n}',
      lk_h: 'Ligar qualquer CMMS a uma checklist', lk_chk: 'Checklist', lk_tag: 'Etiqueta do ativo', lk_wo: 'N.º da ordem de trabalho', lk_by: 'Inspetor (opcional)', lk_out: 'Ligação a colar na ordem de trabalho', lk_copy: 'Copiar ligação', lk_copied: 'Copiado',
      lk_help: 'Funciona com qualquer CMMS ou EAM que aceite uma hiperligação, um campo URL, uma nota ou um código QR numa ordem de trabalho (Pronto, SAP PM, Maximo, Infor, Fiix, UpKeep, folhas de cálculo). A ligação abre esta checklist com a etiqueta e a OT já preenchidas.',
      lk_bulk: 'Ligações em massa (CSV)', lk_bulk_h: 'Uma linha por ativo: etiqueta, id ou título da checklist, OT (opcional).', lk_bulk_go: 'Criar CSV', lk_tpl: 'Abrir a OT no seu CMMS a partir do histórico', lk_tpl_h: 'Cole o endereço de uma OT do seu CMMS, com {wo} no lugar do número, ex. https://cmms.exemplo.com/ot/{wo}', lk_tpl_save: 'Guardar',
      lk_dl: 'Descarregar CSV', cp_none: 'Nada encontrado para esta linha' }
  };
  function lang(){ var l = (window.CMI18N && window.CMI18N.lang) || document.documentElement.lang || 'en'; return D[l] ? l : 'en'; }
  function T(k, v){ var s = (D[lang()] && D[lang()][k] !== undefined) ? D[lang()][k] : (D.en[k] !== undefined ? D.en[k] : k); if (v) s = s.replace(/\{(\w+)\}/g, function(m, n){ return v[n] !== undefined ? v[n] : m; }); return s; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function eqOf(id){ for (var i = 0; i < EQUIPMENT.length; i++) if (EQUIPMENT[i].id === id) return EQUIPMENT[i]; return null; }
  function eqTitle(id){ var e = eqOf(id); return e ? (typeof cleanTitle === 'function' ? cleanTitle(e.title) : e.title) : id; }
  var DAY = 86400000;
  function fmtD(ts){ if (!ts) return '—'; var d = new Date(ts); return d.toISOString().slice(0, 10); }
  function dnum(s){ var t = Date.parse(s); return isFinite(t) ? t : 0; }

  /* ---------------- Charts (inline SVG, no library) ---------------- */
  function chart(pts, o){
    o = o || {}; var W = 560, Ht = o.h || 170, L = 40, R = 12, Tp = 10, B = 24;
    if (!pts.length) return '';
    var xs = pts.map(function(p){ return p.x; }), ys = pts.map(function(p){ return p.y; }).concat((o.refs || []).map(function(r){ return r.y; }));
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs); if (x1 === x0){ x0 -= DAY * 3; x1 += DAY * 3; }
    var y0 = o.min !== undefined ? o.min : Math.min.apply(null, ys), y1 = o.max !== undefined ? o.max : Math.max.apply(null, ys);
    if (y1 === y0){ y1 += 1; y0 -= 1; } var pad = (y1 - y0) * (o.min !== undefined ? 0 : 0.12); y0 -= pad; y1 += pad; if (o.min !== undefined) y0 = o.min; if (o.max !== undefined) y1 = o.max;
    function X(v){ return L + (v - x0) / (x1 - x0) * (W - L - R); } function Y(v){ return Tp + (1 - (v - y0) / (y1 - y0)) * (Ht - Tp - B); }
    var s = '<svg class="ix-svg" viewBox="0 0 ' + W + ' ' + Ht + '" role="img" aria-label="' + esc(o.label || '') + '">';
    for (var g = 0; g <= 4; g++){ var gv = y0 + (y1 - y0) * g / 4, gy = Y(gv); s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + gy + '" y2="' + gy + '" class="ix-grid"/><text x="' + (L - 5) + '" y="' + (gy + 3) + '" class="ix-ax" text-anchor="end">' + (Math.abs(y1 - y0) < 5 ? gv.toFixed(1) : Math.round(gv)) + '</text>'; }
    var nT = Math.min(5, pts.length); for (var t = 0; t < nT; t++){ var tv = x0 + (x1 - x0) * (nT === 1 ? 0.5 : t / (nT - 1)); s += '<text x="' + X(tv) + '" y="' + (Ht - 6) + '" class="ix-ax" text-anchor="middle">' + fmtD(tv).slice(5) + '</text>'; }
    (o.bands || []).forEach(function(b){ s += '<rect x="' + L + '" width="' + (W - L - R) + '" y="' + Y(Math.min(b.to, y1)) + '" height="' + Math.max(0, Y(Math.max(b.from, y0)) - Y(Math.min(b.to, y1))) + '" class="ix-band ' + b.cls + '"/>'; });
    (o.refs || []).forEach(function(r){ var ry = Y(r.y); s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + ry + '" y2="' + ry + '" class="ix-ref ' + (r.cls || '') + '"/><text x="' + (W - R - 2) + '" y="' + (ry - 3) + '" class="ix-ref-t" text-anchor="end">' + esc(r.label) + '</text>'; });
    if (pts.length > 1) s += '<polyline class="ix-line" points="' + pts.map(function(p){ return X(p.x).toFixed(1) + ',' + Y(p.y).toFixed(1); }).join(' ') + '"/>';
    pts.forEach(function(p){ s += '<circle cx="' + X(p.x).toFixed(1) + '" cy="' + Y(p.y).toFixed(1) + '" r="3.4" class="ix-dot ' + (p.cls || '') + '"><title>' + esc(fmtD(p.x) + ': ' + (o.unit ? p.y + ' ' + o.unit : p.y)) + '</title></circle>'; });
    return s + '</svg>';
  }
  function spark(vals){
    if (vals.length < 2) return '<span class="dk-muted">—</span>';
    var w = 70, h = 20, mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals); if (mx === mn){ mx += 1; mn -= 1; }
    var pts = vals.map(function(v, i){ return (i / (vals.length - 1) * (w - 4) + 2).toFixed(1) + ',' + ((1 - (v - mn) / (mx - mn)) * (h - 4) + 2).toFixed(1); }).join(' ');
    var dn = vals[vals.length - 1] < vals[0] - 3;
    return '<svg class="ix-spark ' + (dn ? 'dn' : '') + '" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"><polyline points="' + pts + '"/></svg>';
  }
  function bandCls(s){ return s >= 80 ? 'ok' : s >= 60 ? 'med' : s >= 40 ? 'high' : 'crit'; }

  /* ---------------- Example data (never saved, never synced) ---------------- */
  function demoData(){
    var now = Date.now(), recs = [], plan = { items: {}, updatedAt: 1, start: now - 60 * DAY };
    function pick(cat){ for (var i = 0; i < EQUIPMENT.length; i++) if (EQUIPMENT[i].category === cat) return EQUIPMENT[i]; return EQUIPMENT[0]; }
    function mk(eq, tag, date, health, cat, extra){
      var r = { id: eq.id + '|' + tag + '|DEMO|' + date, asset: eq.id + '|' + tag, eqId: eq.id, eqTitle: eq.title, cat: cat || eq.category, tag: tag, wo: 'DEMO', date: date, by: 'Example Inspector', at: Date.parse(date),
        health: { score: health, band: bandCls(health) === 'ok' ? 'good' : bandCls(health) === 'med' ? 'fair' : 'poor', label: '' }, counts: { total: 40, ok: 38, notok: 0, na: 2 }, verdict: health < 60 ? 'NOT OK' : 'OK', defects: [], readings: [], thickness: [], v: 'demo' };
      Object.keys(extra || {}).forEach(function(k){ r[k] = extra[k]; }); if (r.defects.length){ r.counts.notok = r.defects.length; r.verdict = health < 60 ? 'NOT OK' : 'OK WITH DEFECTS'; } return r;
    }
    var ph = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" fill="#cfd8dc"/><text x="60" y="64" font-size="13" text-anchor="middle" fill="#455a64" font-family="sans-serif">Demo photo</text></svg>');
    var e1 = pick('rotating'), e2 = pick('static'), e3 = pick('routes');
    var hs = [93, 92, 92, 90, 88, 84, 79, 74, 70, 66, 63, 61];
    for (var i = 0; i < 12; i++){
      var dt = fmtD(now - (12 - i) * 7 * DAY), vib = [2.1, 2.2, 2.2, 2.4, 2.8, 3.3, 3.9, 4.4, 4.8, 5.1, 5.3, 5.6][i];
      var d = []; if (i >= 6) d.push({ id: 'd1', sec: 'Bearings', text: 'Drive-end bearing — noise / temperature', finding: 'Rising vibration and noise at DE bearing', action: 'Raise WR, plan bearing change, increase greasing', pr: i >= 9 ? 'P2' : 'P3', t: Date.parse(dt), photos: i >= 8 ? [ph] : [], nPhotos: i >= 8 ? 1 : 0 });
      if (i === 10) d.push({ id: 'd2', sec: 'Coupling', text: 'Coupling guard — loose fixing', finding: 'Guard bolt missing', action: 'Replace bolt', pr: 'P3', t: Date.parse(dt), photos: [], nPhotos: 0 });
      recs.push(mk(e1, '310-PP-021', dt, hs[i], 'rotating', { defects: d, readings: [{ id: 'vib', label: 'Vibration DE (mm/s)', unit: 'mm/s', v: vib }, { id: 'temp', label: 'Bearing temperature DE (°C)', unit: '°C', v: 52 + i * 1.6 }] }));
    }
    for (var j = 0; j < 7; j++){
      var dt2 = fmtD(now - (6 - j) * 30 * DAY), cur = +(12.0 - j * 0.11).toFixed(2);
      recs.push(mk(e2, 'A90-VT-A02', dt2, [90, 90, 88, 88, 85, 84, 82][j], 'static', { thickness: [{ id: 't1', label: 'Shell course 1 — CML 3', sec: 'Thickness', current: cur, previous: j ? +(12.0 - (j - 1) * 0.11).toFixed(2) : null, previousDate: '', min: 9.5, nominal: 12 }], defects: j >= 4 ? [{ id: 'd1', sec: 'Coating', text: 'External coating — blistering', finding: 'Blistering 0.5 m² near the nozzle', action: 'Spot repair at next stop', pr: 'P4', t: Date.parse(dt2), photos: [], nPhotos: 0 }] : [] }));
    }
    for (var k = 0; k < 30; k++){ if (k % 5 === 4 || k === 11 || k === 17) continue; recs.push(mk(e3, 'RT-ACID-01', fmtD(now - (30 - k) * DAY), 85 + (k % 4))); }
    plan.items[e1.id + '|310-PP-021'] = { eqId: e1.id, tag: '310-PP-021', freq: 7, area: 'Acid plant', added: now - 90 * DAY };
    plan.items[e2.id + '|A90-VT-A02'] = { eqId: e2.id, tag: 'A90-VT-A02', freq: 30, area: 'Acid plant', added: now - 200 * DAY };
    plan.items[e3.id + '|RT-ACID-01'] = { eqId: e3.id, tag: 'RT-ACID-01', freq: 1, area: 'Acid plant', added: now - 40 * DAY };
    var e4 = pick('lube'); if (e4) plan.items[e4.id + '|LUBE-RT-02'] = { eqId: e4.id, tag: 'LUBE-RT-02', freq: 7, area: 'Acid plant', added: now - 30 * DAY };
    return { recs: recs, plan: plan };
  }

  /* ---------------- Tabs ---------------- */
  function setTab(t){
    tab = t;
    var root = document.getElementById('dkRoot'), ext = document.getElementById('dkExt'), per = document.querySelector('#dashView .dk-ctl');
    if (root) root.style.display = t === 'ov' ? '' : 'none'; if (ext) ext.style.display = t === 'ov' ? 'none' : '';
    if (per) per.style.visibility = t === 'ov' ? '' : 'hidden';
    document.querySelectorAll('#dkTabs button').forEach(function(b){ b.classList.toggle('on', b.getAttribute('data-tab') === t); b.setAttribute('aria-selected', b.getAttribute('data-tab') === t ? 'true' : 'false'); });
    if (t === 'ov'){ if (window.CMIDash) window.CMIDash.render(); } else render();
    window.scrollTo(0, 0);
  }
  function tabLabels(){ document.querySelectorAll('#dkTabs button').forEach(function(b){ b.textContent = T('t_' + b.getAttribute('data-tab')); }); }

  /* ---------------- Plan tab ---------------- */
  function chkOptions(){
    var cats = (typeof CATEGORIES !== 'undefined' ? CATEGORIES : []), h = '';
    cats.forEach(function(c){ var list = EQUIPMENT.filter(function(e){ return e.category === c.id; }); if (!list.length) return;
      h += '<optgroup label="' + esc(c.title) + '">' + list.map(function(e){ return '<option value="' + esc(e.id) + '">' + esc(typeof cleanTitle === 'function' ? cleanTitle(e.title) : e.title) + '</option>'; }).join('') + '</optgroup>'; });
    return h;
  }
  function renderPlan(){
    var ps = H.plan.status(Date.now(), planPeriod), soon = ps.rows.filter(function(r){ return r.status === 'due-soon'; }).length, h = '';
    if (H.isDemo()) h += demoBar();
    h += '<div class="dk-tiles ix-tiles">' +
      tile(T('pl_planned'), ps.planned, T('pl_planned_s'), '') +
      tile(T('pl_over'), ps.overdue, T('pl_over_s', { p: ps.planned ? Math.round(ps.overdue / ps.planned * 100) : 0 }), ps.overdue ? (ps.overdue / Math.max(1, ps.planned) >= 0.3 ? 'crit' : 'high') : 'ok') +
      tile(T('pl_comp'), ps.compliance === null ? '—' : ps.compliance + '%', ps.compliance === null ? '' : T('pl_comp_s', { d: ps.done, e: ps.expected, n: ps.periodDays }), ps.compliance === null ? '' : (ps.compliance >= 90 ? 'ok' : ps.compliance >= 75 ? 'med' : 'high')) +
      tile(T('pl_soon'), soon, T('pl_soon_s'), soon ? 'med' : 'ok') + '</div>';
    h += '<section class="dk-card ix-card"><h2>' + esc(T('pl_list')) + '</h2>';
    if (!ps.rows.length) h += '<p class="ix-p">' + esc(T('pl_none')) + '</p>';
    else {
      h += '<div class="ix-scroll"><table class="dk-table ix-table"><thead><tr><th class="l">' + T('h_asset') + '</th><th>' + T('h_area') + '</th><th>' + T('h_freq') + '</th><th>' + T('h_last') + '</th><th>' + T('h_due') + '</th><th>' + T('h_late') + '</th><th>' + T('h_health') + '</th><th>' + T('h_status') + '</th><th></th></tr></thead><tbody>';
      ps.rows.forEach(function(r){
        var cls = (r.status === 'overdue' || r.status === 'never-overdue') ? 'hot' : r.status === 'due-soon' ? 'soon' : '', lab = r.status === 'overdue' ? T('st_overdue') : r.status === 'never-overdue' ? T('st_never') : r.status === 'due-soon' ? T('st_soon') : T('st_ok');
        h += '<tr class="dk-click ix-row ' + cls + '" data-open="' + esc(r.eqId) + '" data-tag="' + esc(r.tag) + '" tabindex="0"><td class="l"><b>' + esc(eqTitle(r.eqId)) + '</b>' + (r.tag ? ' <span class="dk-tag">' + esc(r.tag) + '</span>' : '') + '</td><td>' + esc(r.area || '—') + '</td><td>' + r.freq + ' ' + T('days') + '</td><td>' + (r.last || T('never')) + '</td><td>' + fmtD(r.due) + '</td><td class="' + (r.overdueDays ? 'dk-red' : '') + '">' + (r.overdueDays ? r.overdueDays + ' ' + T('days') : '—') + '</td><td>' + (r.health === null ? '—' : '<b class="ix-h ' + bandCls(r.health) + '">' + r.health + '</b>') + '</td><td><span class="ix-st ' + cls + '">' + lab + '</span></td><td><button type="button" class="dk-btn small" data-act="rm" data-k="' + esc(r.key) + '">' + T('remove') + '</button></td></tr>';
      });
      h += '</tbody></table></div>';
    }
    h += '</section>';
    h += '<section class="dk-card ix-card"><h2>' + esc(T('add_h')) + '</h2><div class="ix-form"><label>' + T('add_chk') + '<select id="ixChk">' + chkOptions() + '</select></label><label>' + T('add_tag') + '<input id="ixTag" type="text" placeholder="310-PP-021"></label><label>' + T('add_freq') + '<select id="ixFreq">' +
      [1, 7, 14, 30, 90, 180, 365].map(function(f){ return '<option value="' + f + '"' + (f === 30 ? ' selected' : '') + '>' + T('f' + f) + ' (' + f + ' ' + T('days') + ')</option>'; }).join('') + '</select></label><label>' + T('add_area') + '<input id="ixArea" type="text" placeholder="Acid plant"></label><button type="button" class="dk-btn primary" data-act="add">' + T('add_btn') + '</button></div>' +
      '<div class="ix-actions"><button type="button" class="dk-btn" data-act="planall">' + T('add_all') + '</button></div>' +
      '<details class="ix-det"><summary>' + T('add_csv') + '</summary><p class="ix-p">' + esc(T('add_csv_h')) + '</p><textarea id="ixCsv" rows="4" placeholder="310-PP-021, Centrifugal pump, 7, Acid plant"></textarea><button type="button" class="dk-btn" data-act="csvplan">' + T('add_csv_go') + '</button></details>' + (flash ? '<p class="ix-flash">' + esc(flash) + '</p>' : '') + '</section>';
    return h;
  }
  function tile(label, big, sub, sev){ return '<div class="dk-tile ' + (sev || '') + '"><div class="dk-tl">' + esc(label) + '</div><div class="dk-big"><b>' + big + '</b></div><div class="dk-ts">' + esc(sub) + '</div></div>'; }
  function demoBar(){ return '<div class="dk-demo"><span>' + esc(T('hi_demo_bar')) + '</span><button type="button" class="dk-btn small" data-act="demooff">' + esc(T('hi_demo_off')) + '</button></div>'; }

  /* ---------------- History tab ---------------- */
  function renderHist(){
    var ch = H.byAsset(), keys = Object.keys(ch), h = '';
    if (H.isDemo()) h += demoBar();
    if (!keys.length) return h + '<section class="dk-card ix-card"><p class="ix-p">' + esc(T('hi_empty')) + '</p><div class="ix-actions"><button type="button" class="dk-btn primary" data-act="demo">' + esc(T('hi_demo')) + '</button><label class="dk-btn">' + esc(T('imp_json')) + '<input type="file" id="ixImp" accept=".json" style="display:none"></label></div></section>';
    if (selAsset && ch[selAsset]) return h + renderAsset(selAsset, ch[selAsset]);
    selAsset = '';
    var lc = H.lifecycle(), openBy = {}; lc.open.forEach(function(o){ openBy[o.asset] = (openBy[o.asset] || 0) + 1; });
    var f = histFilter.toLowerCase();
    h += '<section class="dk-card ix-card"><div class="ix-headrow"><h2>' + esc(T('hi_list')) + '</h2><input id="ixFilter" type="search" placeholder="' + esc(T('hi_filter')) + '" value="' + esc(histFilter) + '"></div><div class="ix-scroll"><table class="dk-table ix-table"><thead><tr><th class="l">' + T('h_asset') + '</th><th>' + T('h_insp') + '</th><th>' + T('h_last') + '</th><th>' + T('h_health') + '</th><th>' + T('h_trend') + '</th><th>' + T('h_open') + '</th></tr></thead><tbody>';
    keys.sort(function(a, b){ var la = ch[a][ch[a].length - 1], lb = ch[b][ch[b].length - 1]; return lb.date.localeCompare(la.date); }).forEach(function(k){
      var rs = ch[k], last = rs[rs.length - 1], hs = rs.filter(function(r){ return r.health; }).map(function(r){ return r.health.score; });
      if (f && (eqTitle(last.eqId) + ' ' + last.tag).toLowerCase().indexOf(f) < 0) return;
      h += '<tr class="dk-click" data-asset="' + esc(k) + '" tabindex="0"><td class="l"><b>' + esc(eqTitle(last.eqId)) + '</b>' + (last.tag ? ' <span class="dk-tag">' + esc(last.tag) + '</span>' : '') + '</td><td>' + rs.length + '</td><td>' + last.date + '</td><td>' + (last.health ? '<b class="ix-h ' + bandCls(last.health.score) + '">' + last.health.score + '</b>' : '—') + '</td><td>' + spark(hs) + '</td><td class="' + (openBy[k] ? 'dk-red' : '') + '">' + (openBy[k] || 0) + '</td></tr>';
    });
    h += '</tbody></table></div><div class="ix-actions"><button type="button" class="dk-btn" data-act="hjson">' + T('exp_json') + '</button><button type="button" class="dk-btn" data-act="hcsv">' + T('exp_csv') + '</button><label class="dk-btn">' + T('imp_json') + '<input type="file" id="ixImp" accept=".json" style="display:none"></label>' + (H.isDemo() ? '' : '<button type="button" class="dk-btn" data-act="demo">' + T('hi_demo') + '</button>') + '</div></section>';
    return h;
  }
  function photoImg(p){
    if (typeof p === 'string') return '<img src="' + esc(p) + '" alt="" data-zoom="1">';
    if (p && p.fid){ if (photoCache[p.fid]) return '<img src="' + esc(photoCache[p.fid]) + '" alt="" data-zoom="1">'; return '<img data-fid="' + esc(p.fid) + '" alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==">'; }
    return '';
  }
  function renderAsset(k, recs){
    var last = recs[recs.length - 1], h = '', title = eqTitle(last.eqId);
    h += '<section class="dk-card ix-card"><div class="ix-headrow"><button type="button" class="dk-btn small" data-act="hback">← ' + T('hi_back') + '</button><h2>' + esc(title) + (last.tag ? ' <span class="dk-tag">' + esc(last.tag) + '</span>' : '') + '</h2></div>';
    var hp = recs.filter(function(r){ return r.health; }).map(function(r){ return { x: dnum(r.date), y: r.health.score, cls: bandCls(r.health.score) }; });
    h += '<h3 class="ix-h3">' + T('hi_health') + '</h3>' + (hp.length ? chart(hp, { min: 0, max: 100, unit: '%', label: T('hi_health'), bands: [{ from: 0, to: 40, cls: 'crit' }, { from: 40, to: 60, cls: 'high' }], refs: [{ y: 60, label: '60', cls: 'warn' }] }) : '<p class="ix-p">—</p>') + '</section>';
    // thickness
    var tIds = {}; recs.forEach(function(r){ (r.thickness || []).forEach(function(t){ tIds[t.id] = t.label; }); });
    Object.keys(tIds).forEach(function(id){
      var pts = [], min = null; recs.forEach(function(r){ (r.thickness || []).forEach(function(t){ if (t.id === id){ pts.push({ x: dnum(r.date), y: t.current }); if (t.min !== null) min = t.min; } }); });
      var info = T('hi_few'), unit = 'mm';
      if (pts.length >= 2){
        var yrs = (pts[pts.length - 1].x - pts[0].x) / (365.25 * DAY), loss = pts[0].y - pts[pts.length - 1].y, rate = yrs > 0 ? loss / yrs : 0;
        info = T('hi_rate') + ': ' + (rate > 0.005 ? rate.toFixed(2) + ' mm/yr' : T('hi_stable')) + (min !== null && rate > 0.005 ? ' · ' + T('hi_rul') + ': ' + (Math.max(0, (pts[pts.length - 1].y - min) / rate)).toFixed(1) + ' yr' : '');
      }
      h += '<section class="dk-card ix-card"><h3 class="ix-h3">' + T('hi_thick') + ' — ' + esc(tIds[id]) + '</h3>' + chart(pts, { unit: unit, label: tIds[id], refs: min !== null ? [{ y: min, label: T('hi_min') + ' ' + min, cls: 'crit' }] : [] }) + '<p class="ix-p"><b>' + info + '</b></p></section>';
    });
    // readings
    var rd = {}; recs.forEach(function(r){ (r.readings || []).forEach(function(x){ rd[x.id] = x.label; }); });
    var rk = Object.keys(rd);
    if (rk.length){
      if (!rd[selReading]) selReading = rk[0];
      var pts2 = []; recs.forEach(function(r){ (r.readings || []).forEach(function(x){ if (x.id === selReading) pts2.push({ x: dnum(r.date), y: x.v }); }); });
      h += '<section class="dk-card ix-card"><div class="ix-headrow"><h3 class="ix-h3">' + T('hi_read') + '</h3><label class="ix-pick">' + T('hi_pick') + ' <select id="ixRead">' + rk.map(function(i){ return '<option value="' + esc(i) + '"' + (i === selReading ? ' selected' : '') + '>' + esc(rd[i]) + '</option>'; }).join('') + '</select></label></div>' + chart(pts2, { label: rd[selReading] }) + '</section>';
    }
    // defects lifecycle for this asset
    var lc = H.lifecycle(), list = [];
    lc.open.forEach(function(o){ if (o.asset === k) list.push({ open: true, o: o }); });
    lc.closed.forEach(function(c){ if (c.asset === k) list.push({ open: false, o: c }); });
    h += '<section class="dk-card ix-card"><h3 class="ix-h3">' + T('hi_defects') + '</h3>';
    if (!list.length) h += '<p class="ix-p">—</p>';
    else {
      h += '<div class="ix-defs">';
      list.sort(function(a, b){ return (b.open - a.open) || dnum(a.o.first) - dnum(b.o.first); }).forEach(function(x){
        var d = x.o.d, age = Math.round(((x.open ? Date.now() : dnum(x.o.closed)) - dnum(x.o.first)) / DAY), ph = (d.photos || []).map(photoImg).join('');
        h += '<div class="ix-def ' + (x.open ? 'open' : 'closed') + '"><div class="ix-def-h"><span class="dk-pill ' + (d.pr === 'P1' ? 'p1' : d.pr === 'P2' ? 'p2' : d.pr === 'P3' ? 'p3' : 'p4') + '">' + esc(d.pr || '?') + '</span><b>' + esc(d.text) + '</b><span class="ix-def-s">' + (x.open ? T('d_open') + ' · ' + T('d_for', { n: age }) : T('d_closed') + ' · ' + T('d_took', { n: age })) + ' · ' + T('d_first') + ' ' + x.o.first + '</span></div>' +
          '<div class="ix-def-b">' + (d.finding ? '<div><em>' + esc(d.finding) + '</em></div>' : '') + (d.action ? '<div>→ ' + esc(d.action) + '</div>' : '') + '</div><div class="ix-ph">' + (ph || '<span class="dk-muted">' + T('d_nophoto') + '</span>') + '</div></div>';
      });
      h += '</div>';
    }
    h += '</section>';
    // records
    h += '<section class="dk-card ix-card"><h3 class="ix-h3">' + T('hi_recs') + '</h3><div class="ix-scroll"><table class="dk-table ix-table"><thead><tr><th class="l">' + T('h_date') + '</th><th>' + T('h_wo') + '</th><th>' + T('h_by') + '</th><th>' + T('h_health') + '</th><th>' + T('h_ver') + '</th><th>' + T('h_def') + '</th><th>' + T('h_sync') + '</th></tr></thead><tbody>';
    recs.slice().reverse().forEach(function(r){
      var u = H.cmmsOpenUrl(r.wo), wo = r.wo ? (u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(r.wo) + '</a>' : esc(r.wo)) : '—';
      h += '<tr><td class="l">' + r.date + '</td><td>' + wo + '</td><td>' + esc(r.by || '—') + '</td><td>' + (r.health ? r.health.score : '—') + '</td><td>' + esc(r.verdict) + '</td><td>' + (r.counts ? r.counts.notok : 0) + '</td><td>' + (r.sync === 'done' ? '✓' : r.sync === 'demo' ? 'demo' : '⏳') + '</td></tr>';
    });
    return h + '</tbody></table></div></section>';
  }
  function loadPhotos(){
    var ext = document.getElementById('dkExt'); if (!ext) return;
    ext.querySelectorAll('img[data-fid]').forEach(function(img){
      var fid = img.getAttribute('data-fid'); if (photoCache[fid]){ img.src = photoCache[fid]; return; }
      if (!H.sync.configured()) return;
      H.sync.photo(fid).then(function(d){ photoCache[fid] = d; img.src = d; img.setAttribute('data-zoom', '1'); }).catch(function(){});
    });
  }

  /* ---------------- Team & links tab ---------------- */
  function syncStatusHtml(){
    var c = H.sync.cfg(), st = H.sync.status(), n = H.sync.pendingCount(), cls = 'off', msg = T('tm_off');
    if (H.sync.configured()){
      if (st.state === 'syncing'){ cls = 'busy'; msg = T('tm_busy'); }
      else if (st.state === 'error' || st.state === 'offline'){ cls = 'err'; msg = T('tm_err', { e: st.err }); }
      else { cls = 'ok'; msg = T('tm_ok') + (st.last ? ' · ' + T('tm_last', { t: new Date(st.last).toLocaleString() }) : ''); }
      msg += ' · ' + (n ? T('tm_pending', { n: n }) : T('tm_none'));
    }
    return '<div class="ix-sync ' + cls + '" id="ixSyncSt"><span class="ix-led"></span><span>' + esc(msg) + '</span></div>';
  }
  function renderTeam(){
    var c = H.sync.cfg(), cm = H.cmmsCfg(), h = '';
    h += '<section class="dk-card ix-card"><h2>' + T('tm_sync') + '</h2>' + syncStatusHtml() +
      '<div class="ix-form two"><label>' + T('tm_url') + '<input id="ixUrl" type="url" inputmode="url" placeholder="https://script.google.com/macros/s/…/exec" value="' + esc(c.url) + '"></label>' +
      '<label>' + T('tm_key') + '<input id="ixKey" type="password" autocomplete="off" value="' + esc(c.key) + '"></label>' +
      '<label>' + T('tm_user') + '<input id="ixUser" type="text" autocomplete="name" value="' + esc(c.user) + '"></label></div>' +
      '<div class="ix-actions"><button type="button" class="dk-btn primary" data-act="ssave">' + T('tm_save') + '</button><button type="button" class="dk-btn" data-act="stest">' + T('tm_test') + '</button><button type="button" class="dk-btn" data-act="snow">' + T('tm_now') + '</button><button type="button" class="dk-btn" data-act="sbackup">' + T('tm_backup') + '</button></div>' +
      '<p class="ix-flash" id="ixSyncMsg">' + esc(flash) + '</p></section>';
    h += '<section class="dk-card ix-card"><h2>' + T('lk_h') + '</h2><p class="ix-p">' + esc(T('lk_help')) + '</p><div class="ix-form"><label>' + T('lk_chk') + '<select id="lkChk">' + chkOptions() + '</select></label><label>' + T('lk_tag') + '<input id="lkTag" type="text"></label><label>' + T('lk_wo') + '<input id="lkWo" type="text"></label><label>' + T('lk_by') + '<input id="lkBy" type="text"></label></div>' +
      '<label class="ix-out">' + T('lk_out') + '<input id="lkOut" type="text" readonly></label><div class="ix-actions"><button type="button" class="dk-btn primary" data-act="lcopy">' + T('lk_copy') + '</button></div>' +
      '<details class="ix-det"><summary>' + T('lk_bulk') + '</summary><p class="ix-p">' + esc(T('lk_bulk_h')) + '</p><textarea id="lkBulk" rows="5" placeholder="310-PP-021, Centrifugal pump, 4500012345"></textarea><div class="ix-actions"><button type="button" class="dk-btn" data-act="lbulk">' + T('lk_bulk_go') + '</button><button type="button" class="dk-btn" data-act="ldl" id="lkDl" style="display:none">' + T('lk_dl') + '</button></div><pre id="lkBulkOut" class="ix-pre"></pre></details>' +
      '<details class="ix-det"><summary>' + T('lk_tpl') + '</summary><p class="ix-p">' + esc(T('lk_tpl_h')) + '</p><input id="lkTpl" type="text" placeholder="https://cmms.example.com/workorder/{wo}" value="' + esc(cm.tpl || '') + '"><div class="ix-actions"><button type="button" class="dk-btn" data-act="ltpl">' + T('lk_tpl_save') + '</button></div></details></section>';
    return h;
  }
  function updateLink(){
    var g = function(i){ var e = document.getElementById(i); return e ? e.value.trim() : ''; }, out = document.getElementById('lkOut');
    if (out) out.value = H.link(g('lkChk'), g('lkTag'), g('lkWo'), g('lkBy'));
  }
  function findChk(s){
    s = String(s || '').trim().toLowerCase(); if (!s) return null;
    var a = EQUIPMENT.filter(function(e){ return e.id.toLowerCase() === s; })[0];
    if (!a) a = EQUIPMENT.filter(function(e){ return (typeof cleanTitle === 'function' ? cleanTitle(e.title) : e.title).toLowerCase() === s; })[0];
    if (!a) a = EQUIPMENT.filter(function(e){ return (typeof cleanTitle === 'function' ? cleanTitle(e.title) : e.title).toLowerCase().indexOf(s) >= 0; })[0];
    return a || null;
  }
  function parseCsvLine(l){ var out = [], cur = '', q = false; for (var i = 0; i < l.length; i++){ var c = l[i]; if (q){ if (c === '"' && l[i + 1] === '"'){ cur += '"'; i++; } else if (c === '"') q = false; else cur += c; } else if (c === '"') q = true; else if (c === ',' || c === ';' || c === '\t'){ out.push(cur.trim()); cur = ''; } else cur += c; } out.push(cur.trim()); return out; }
  function download(name, text, type){ var b = new Blob([text], { type: type || 'text/plain' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  function csvCell(v){ v = String(v == null ? '' : v); return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }

  /* ---------------- Render + events ---------------- */
  function render(){
    var ext = document.getElementById('dkExt'); if (!ext || tab === 'ov' || !H) return;
    var keepFilter = document.activeElement && document.activeElement.id === 'ixFilter';
    ext.innerHTML = tab === 'plan' ? renderPlan() : tab === 'hist' ? renderHist() : renderTeam();
    if (tab === 'team') updateLink();
    if (tab === 'hist') loadPhotos();
    if (keepFilter){ var f = document.getElementById('ixFilter'); if (f){ f.focus(); f.setSelectionRange(f.value.length, f.value.length); } }
  }
  function openAsset(eqId, tag){
    var eq = eqOf(eqId); if (!eq) return;
    var d = document.getElementById('dashView'); if (d) d.style.display = 'none';
    var cat = CATEGORIES.filter(function(c){ return c.id === eq.category; })[0];
    if (cat) openCategory(cat); openEquipment(eq);
    if (tag){ var el = document.getElementById('f_tag'); if (el && !el.value){ el.value = tag; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); } }
  }
  function zoom(src){
    var o = document.createElement('div'); o.className = 'ix-zoom'; o.innerHTML = '<img src="' + esc(src) + '" alt="">'; o.addEventListener('click', function(){ o.remove(); }); document.body.appendChild(o);
  }
  function setFlash(m, id){ flash = m; var e = document.getElementById(id || 'ixSyncMsg'); if (e) e.textContent = m; }
  function histCsv(){
    var rows = [['asset', 'checklist', 'tag', 'date', 'work_order', 'inspector', 'health', 'verdict', 'defects', 'p1', 'p2', 'readings', 'thickness_mm']];
    H.all().filter(function(r){ return !r.demo; }).forEach(function(r){
      var p1 = (r.defects || []).filter(function(d){ return d.pr === 'P1'; }).length, p2 = (r.defects || []).filter(function(d){ return d.pr === 'P2'; }).length;
      rows.push([r.asset, eqTitle(r.eqId), r.tag, r.date, r.wo, r.by, r.health ? r.health.score : '', r.verdict, r.counts ? r.counts.notok : 0, p1, p2, (r.readings || []).map(function(x){ return x.label + '=' + x.v; }).join(' | '), (r.thickness || []).map(function(x){ return x.label + '=' + x.current; }).join(' | ')]);
    });
    return '﻿' + rows.map(function(r){ return r.map(csvCell).join(','); }).join('\r\n');
  }

  function init(){
    var ext = document.getElementById('dkExt'); H = window.CMIHist; if (!ext || !H) return;
    document.getElementById('dkTabs').addEventListener('click', function(e){ var b = e.target.closest('button[data-tab]'); if (b) setTab(b.getAttribute('data-tab')); });
    var bk = document.getElementById('dkBack'); if (bk) bk.addEventListener('click', function(){ H.clearDemo(); selAsset = ''; });
    var bd = document.getElementById('btnDash'); if (bd) bd.addEventListener('click', function(){ setTab('ov'); });
    ext.addEventListener('click', function(e){
      var t = e.target, z = t.closest && t.closest('img[data-zoom]'); if (z){ zoom(z.src); return; }
      var a = t.closest && t.closest('[data-act]');
      if (a){ act(a.getAttribute('data-act'), a); return; }
      var row = t.closest && t.closest('tr[data-asset]'); if (row){ selAsset = row.getAttribute('data-asset'); render(); window.scrollTo(0, 0); return; }
      row = t.closest && t.closest('tr[data-open]'); if (row) openAsset(row.getAttribute('data-open'), row.getAttribute('data-tag'));
    });
    ext.addEventListener('keydown', function(e){ if (e.key === 'Enter'){ var row = e.target.closest && e.target.closest('tr.dk-click'); if (row) row.click(); } });
    ext.addEventListener('input', function(e){
      var id = e.target.id; if (id === 'ixFilter'){ histFilter = e.target.value; render(); } if (/^lk(Chk|Tag|Wo|By)$/.test(id)) updateLink();
    });
    ext.addEventListener('change', function(e){
      var id = e.target.id; if (id === 'ixRead'){ selReading = e.target.value; render(); } if (id === 'lkChk') updateLink();
      if (id === 'ixImp' && e.target.files && e.target.files[0]){ var fr = new FileReader(); fr.onload = function(){ H.importJson(fr.result).then(function(n){ setFlash(n + ' record(s) imported'); render(); }).catch(function(er){ alert(er.message); }); }; fr.readAsText(e.target.files[0]); }
    });
    H.onChange(function(){ if (tab !== 'ov' && document.getElementById('dashView').style.display !== 'none'){ if (tab === 'team'){ var s = document.getElementById('ixSyncSt'); if (s) s.outerHTML = syncStatusHtml(); } else render(); } });
    new MutationObserver(function(){ tabLabels(); if (tab !== 'ov') render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    tabLabels();
  }
  function act(a, el){
    var g = function(i){ var e = document.getElementById(i); return e ? e.value.trim() : ''; };
    if (a === 'demo'){ var d = demoData(); H.setDemo(d.recs, d.plan); render(); }
    else if (a === 'demooff'){ H.clearDemo(); selAsset = ''; render(); }
    else if (a === 'hback'){ selAsset = ''; render(); }
    else if (a === 'hjson'){ download('cm-inspect-history-' + fmtD(Date.now()) + '.json', H.exportJson(), 'application/json'); }
    else if (a === 'hcsv'){ download('cm-inspect-history-' + fmtD(Date.now()) + '.csv', histCsv(), 'text/csv'); }
    else if (a === 'add'){ var tg = g('ixTag'); if (!tg){ var t = document.getElementById('ixTag'); if (t) t.focus(); return; } H.plan.add(g('ixChk'), tg, parseInt(g('ixFreq'), 10), g('ixArea')); flash = ''; render(); }
    else if (a === 'rm'){ H.plan.remove(el.getAttribute('data-k')); render(); }
    else if (a === 'planall'){ var n = H.plan.fromHistory(); flash = n + ' asset(s) added from the history, default frequency by discipline — adjust in the list.'; render(); }
    else if (a === 'csvplan'){
      var lines = g('ixCsv').split(/\r?\n/).filter(function(l){ return l.trim(); }), ok = 0, bad = [];
      lines.forEach(function(l){ var c = parseCsvLine(l), eq = findChk(c[1]), f = parseInt(c[2], 10); if (c[0] && eq && f > 0){ H.plan.add(eq.id, c[0], f, c[3] || ''); ok++; } else bad.push(l); });
      flash = ok + ' added' + (bad.length ? ', ' + bad.length + ' not understood: ' + bad.slice(0, 3).join(' / ') : ''); render();
    }
    else if (a === 'ssave'){ H.sync.save({ url: g('ixUrl'), key: g('ixKey'), user: g('ixUser') }); setFlash(T('tm_saved')); H.sync.schedule(); }
    else if (a === 'stest'){ H.sync.save({ url: g('ixUrl'), key: g('ixKey'), user: g('ixUser') }); setFlash('…'); H.sync.test().then(function(j){ setFlash(T('tm_testok', { n: j.records })); }).catch(function(e){ setFlash(T('tm_err', { e: e.message })); }); }
    else if (a === 'snow'){ H.sync.save({ url: g('ixUrl'), key: g('ixKey'), user: g('ixUser') }); setFlash(T('tm_busy')); H.sync.now().then(function(r){ setFlash(T('tm_syncok', { n: r && r.n !== undefined ? r.n : 0 })); }).catch(function(e){ setFlash(T('tm_err', { e: e.message })); }); }
    else if (a === 'sbackup'){ setFlash('…'); H.sync.backupNow().then(function(j){ setFlash(T('tm_bk', { n: j.backup })); }).catch(function(e){ setFlash(T('tm_err', { e: e.message })); }); }
    else if (a === 'lcopy'){ var o = document.getElementById('lkOut'); if (o){ o.select(); var done = function(){ el.textContent = T('lk_copied'); setTimeout(function(){ el.textContent = T('lk_copy'); }, 1500); }; if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(o.value).then(done, function(){ document.execCommand('copy'); done(); }); else { document.execCommand('copy'); done(); } } }
    else if (a === 'lbulk'){
      var rows = [['tag', 'checklist', 'work_order', 'link']], shown = [];
      g('lkBulk').split(/\r?\n/).filter(function(l){ return l.trim(); }).forEach(function(l){ var c = parseCsvLine(l), eq = findChk(c[1]); if (c[0] && eq){ var u = H.link(eq.id, c[0], c[2] || '', ''); rows.push([c[0], eq.id, c[2] || '', u]); shown.push(c[0] + '  →  ' + u); } else shown.push(c[0] + '  →  ' + T('cp_none')); });
      var out = document.getElementById('lkBulkOut'); if (out) out.textContent = shown.join('\n'); window.__lkCsv = '﻿' + rows.map(function(r){ return r.map(csvCell).join(','); }).join('\r\n'); var dl = document.getElementById('lkDl'); if (dl) dl.style.display = rows.length > 1 ? '' : 'none';
    }
    else if (a === 'ldl'){ download('cm-inspect-links.csv', window.__lkCsv || '', 'text/csv'); }
    else if (a === 'ltpl'){ var c = H.cmmsCfg(); c.tpl = g('lkTpl'); H.cmmsSave(c); el.textContent = '✓'; setTimeout(function(){ el.textContent = T('lk_tpl_save'); }, 1200); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ H = window.CMIHist; init(); }); else init();
  window.CMIInsight = { setTab: setTab, render: render };
})();
