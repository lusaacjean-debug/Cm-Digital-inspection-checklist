/* CM Inspect — assets/js/dashboard.js
   Management dashboard: one page of decision KPIs built from the inspections saved on this device
   (plus data files imported from other devices). Reads the same drafts the checklist form saves; app.js is not modified.
   Languages: English, Français, Português (other languages show English). © Uranium Plant — internal use only. */
'use strict';
(function(){

  /* ---------------- Policy constants (edit here to change management rules) ---------------- */
  var SLA = { P1: 1, P2: 7, P3: 30, P4: 90 };            // days allowed from first NOT OK to close, by priority (P4 = review at next shutdown)
  var WEIGHT = { P1: 10, P2: 5, P3: 2, P4: 1, '': 2 };   // risk weight per open defect
  var CRIT_MULT = { A: 1.5, B: 1, C: 0.6, '': 1 };       // asset criticality multiplier
  var AGE_BUCKETS = [7, 30, 90];                          // days: <=7, 8-30, 31-90, >90
  var STALE_DAYS = 30;
  var HEALTH_POOR = 60, HEALTH_CRIT = 40, RUL_WATCH = 2;
  var KEYS = { reg: 'cmi_defreg', hist: 'cmi_hist', imp: 'cmi_import', crit: 'cmi_crit', per: 'cmi_dash_period' };
  var DAY = 86400000;

  /* ---------------- Text (EN / FR / PT) ---------------- */
  var D = {
  en: {
    btn:'Management dashboard', btnSub:'KPIs, risk and decisions on one page', back:'Inspections', title:'Management dashboard',
    sub:'Asset health, defects and decisions — one page', period:'Period', p7:'Last 7 days', p30:'Last 30 days', p90:'Last 90 days',
    scope:'{n} inspections on {a} assets in the last {d} days', src:'Source: this device{i}', srcImp:' + {n} imported', demoBar:'EXAMPLE DATA — not real inspections. Nothing on this page is saved.', demoOff:'Exit example data',
    t_act:'Act now', t_act_s:'{p1} P1 defects · {h} prestart holds', t_over:'Overdue defects', t_over_s:'{p}% of {o} open are past their deadline',
    t_health:'Fleet health', t_health_s:'{n} assets below {t}% · {a} assessed', t_back:'Open defects', t_back_s:'+{n} new · −{c} closed in period',
    t_ontime:'Closed on time', t_ontime_s:'{c} closed · avg {d} days to close', t_ontime_none:'No defect closed in this period', t_qual:'Record quality', t_qual_s:'defects with priority, finding and action',
    dec:'Decisions required', mat:'Open defects by priority and age', trend:'Trend', disc:'By discipline', att:'Assets needing attention',
    c7:'≤ 7 d', c30:'8–30 d', c90:'31–90 d', c91:'> 90 d', p1:'P1 Immediate', p2:'P2 ≤ 7 days', p3:'P3 ≤ 30 days', p4:'P4 Next shutdown', p0:'No priority', tot:'Total',
    h_disc:'Discipline', h_insp:'Inspected', h_health:'Health', h_open:'Open', h_p12:'P1–P2', h_over:'Overdue', h_asset:'Asset', h_def:'Defects', h_old:'Oldest', h_cls:'Class', h_score:'Score',
    d:'d', yr:'yr', rul:'Life left', none:'—',
    d_p1:'{n} P1 defect(s) open — oldest {d} d on {a}. Confirm the asset is isolated and a work request is raised.',
    d_hold:'{n} prestart checklist(s) have a NOT OK item — the equipment must not operate until it is cleared.',
    d_over:'{n} defect(s) are past their priority deadline — worst: {a}, {d} d late. Re-prioritise or allocate resources.',
    d_health:'{n} asset(s) have health below {t}%. Plan the repair or the shutdown scope.',
    d_rul:'{n} asset(s) have less than {y} years of remaining life — lowest: {a}, {l} yr. Plan replacement or re-measure.',
    d_stale:'{n} asset(s) with open defects were not re-inspected for over {s} days. Verify the defects are still present.',
    d_qual:'{n} defect(s) lack a priority, finding or action. Complete them so these KPIs can be trusted.',
    d_none:'No decision required for the data recorded. Keep inspecting.',
    trend_none:'The trend builds up day by day as inspections are saved and this page is opened.', tr_open:'Open defects', tr_health:'Avg health %',
    empty:'No inspection has been recorded on this device yet. Complete an inspection, import your team’s data files, or look at the example data.', demo:'Show example data',
    exp_csv:'Export defects (CSV)', exp_json:'Export data file', imp_json:'Import data file', print:'Print / PDF',
    imported:'Imported {n} inspection(s) from the file.', imp_bad:'This file is not a CM Inspect data file.', csvNone:'No open defect to export.',
    note:'Score = Σ defect weight (P1 ×10, P2 ×5, P3 ×2, P4 ×1) × 1.5 if overdue, + (100 − health) ÷ 20, × class A 1.5 / B 1 / C 0.6. Deadlines: P1 1 d · P2 7 d · P3 30 d · P4 90 d.',
    note2:'Figures cover this device and imported files only. To combine several devices, each person uses “Export data file” and the manager uses “Import data file”.',
    cls:'Criticality class (A critical · B important · C standard)', openAsset:'Open this checklist', ok:'Good', worst:'Worst'
  },
  fr: {
    btn:'Tableau de bord de gestion', btnSub:'Indicateurs, risques et décisions sur une page', back:'Inspections', title:'Tableau de bord de gestion',
    sub:'Santé des actifs, défauts et décisions — une seule page', period:'Période', p7:'7 derniers jours', p30:'30 derniers jours', p90:'90 derniers jours',
    scope:'{n} inspections sur {a} actifs au cours des {d} derniers jours', src:'Source : cet appareil{i}', srcImp:' + {n} importées', demoBar:'DONNÉES D’EXEMPLE — ce ne sont pas de vraies inspections. Rien n’est enregistré.', demoOff:'Quitter les données d’exemple',
    t_act:'Agir maintenant', t_act_s:'{p1} défauts P1 · {h} blocages avant démarrage', t_over:'Défauts en retard', t_over_s:'{p} % des {o} ouverts ont dépassé leur délai',
    t_health:'Santé du parc', t_health_s:'{n} actifs sous {t} % · {a} évalués', t_back:'Défauts ouverts', t_back_s:'+{n} nouveaux · −{c} clos sur la période',
    t_ontime:'Clos dans les délais', t_ontime_s:'{c} clos · {d} j en moyenne pour clore', t_ontime_none:'Aucun défaut clos sur cette période', t_qual:'Qualité des relevés', t_qual_s:'défauts avec priorité, constat et action',
    dec:'Décisions à prendre', mat:'Défauts ouverts par priorité et ancienneté', trend:'Tendance', disc:'Par discipline', att:'Actifs à surveiller',
    c7:'≤ 7 j', c30:'8–30 j', c90:'31–90 j', c91:'> 90 j', p1:'P1 Immédiat', p2:'P2 ≤ 7 jours', p3:'P3 ≤ 30 jours', p4:'P4 Prochain arrêt', p0:'Sans priorité', tot:'Total',
    h_disc:'Discipline', h_insp:'Inspectés', h_health:'Santé', h_open:'Ouverts', h_p12:'P1–P2', h_over:'En retard', h_asset:'Actif', h_def:'Défauts', h_old:'Plus ancien', h_cls:'Classe', h_score:'Score',
    d:'j', yr:'an', rul:'Vie restante', none:'—',
    d_p1:'{n} défaut(s) P1 ouvert(s) — le plus ancien depuis {d} j sur {a}. Confirmer que l’actif est consigné et qu’une demande de travail est émise.',
    d_hold:'{n} contrôle(s) avant démarrage avec un point NON OK — l’équipement ne doit pas fonctionner tant qu’il n’est pas levé.',
    d_over:'{n} défaut(s) ont dépassé le délai de leur priorité — pire cas : {a}, {d} j de retard. Revoir la priorité ou affecter des ressources.',
    d_health:'{n} actif(s) ont une santé inférieure à {t} %. Planifier la réparation ou le périmètre de l’arrêt.',
    d_rul:'{n} actif(s) ont moins de {y} ans de durée de vie restante — le plus bas : {a}, {l} an(s). Planifier le remplacement ou refaire la mesure.',
    d_stale:'{n} actif(s) avec défauts ouverts n’ont pas été réinspectés depuis plus de {s} jours. Vérifier que les défauts sont toujours présents.',
    d_qual:'{n} défaut(s) n’ont pas de priorité, de constat ou d’action. Les compléter pour que ces indicateurs soient fiables.',
    d_none:'Aucune décision requise pour les données saisies. Continuez les inspections.',
    trend_none:'La tendance se construit jour après jour, au fil des inspections enregistrées et des ouvertures de cette page.', tr_open:'Défauts ouverts', tr_health:'Santé moy. %',
    empty:'Aucune inspection n’est enregistrée sur cet appareil. Réalisez une inspection, importez les fichiers de votre équipe ou regardez les données d’exemple.', demo:'Voir les données d’exemple',
    exp_csv:'Exporter les défauts (CSV)', exp_json:'Exporter le fichier de données', imp_json:'Importer un fichier de données', print:'Imprimer / PDF',
    imported:'{n} inspection(s) importée(s) depuis le fichier.', imp_bad:'Ce fichier n’est pas un fichier de données CM Inspect.', csvNone:'Aucun défaut ouvert à exporter.',
    note:'Score = Σ poids des défauts (P1 ×10, P2 ×5, P3 ×2, P4 ×1) × 1,5 si en retard, + (100 − santé) ÷ 20, × classe A 1,5 / B 1 / C 0,6. Délais : P1 1 j · P2 7 j · P3 30 j · P4 90 j.',
    note2:'Les chiffres couvrent cet appareil et les fichiers importés uniquement. Pour réunir plusieurs appareils, chacun utilise « Exporter le fichier de données » et le responsable utilise « Importer un fichier de données ».',
    cls:'Classe de criticité (A critique · B importante · C standard)', openAsset:'Ouvrir cette liste de contrôle', ok:'Bon', worst:'Pire'
  },
  pt: {
    btn:'Painel de gestão', btnSub:'Indicadores, risco e decisões numa só página', back:'Inspeções', title:'Painel de gestão',
    sub:'Saúde dos ativos, defeitos e decisões — uma só página', period:'Período', p7:'Últimos 7 dias', p30:'Últimos 30 dias', p90:'Últimos 90 dias',
    scope:'{n} inspeções em {a} ativos nos últimos {d} dias', src:'Fonte: este dispositivo{i}', srcImp:' + {n} importadas', demoBar:'DADOS DE EXEMPLO — não são inspeções reais. Nada nesta página é guardado.', demoOff:'Sair dos dados de exemplo',
    t_act:'Agir agora', t_act_s:'{p1} defeitos P1 · {h} bloqueios pré-arranque', t_over:'Defeitos em atraso', t_over_s:'{p}% dos {o} abertos passaram o prazo',
    t_health:'Saúde da frota', t_health_s:'{n} ativos abaixo de {t}% · {a} avaliados', t_back:'Defeitos abertos', t_back_s:'+{n} novos · −{c} fechados no período',
    t_ontime:'Fechados a tempo', t_ontime_s:'{c} fechados · média de {d} dias para fechar', t_ontime_none:'Nenhum defeito fechado neste período', t_qual:'Qualidade dos registos', t_qual_s:'defeitos com prioridade, constatação e ação',
    dec:'Decisões necessárias', mat:'Defeitos abertos por prioridade e idade', trend:'Tendência', disc:'Por disciplina', att:'Ativos que precisam de atenção',
    c7:'≤ 7 d', c30:'8–30 d', c90:'31–90 d', c91:'> 90 d', p1:'P1 Imediato', p2:'P2 ≤ 7 dias', p3:'P3 ≤ 30 dias', p4:'P4 Próxima paragem', p0:'Sem prioridade', tot:'Total',
    h_disc:'Disciplina', h_insp:'Inspecionados', h_health:'Saúde', h_open:'Abertos', h_p12:'P1–P2', h_over:'Em atraso', h_asset:'Ativo', h_def:'Defeitos', h_old:'Mais antigo', h_cls:'Classe', h_score:'Pontuação',
    d:'d', yr:'ano', rul:'Vida restante', none:'—',
    d_p1:'{n} defeito(s) P1 aberto(s) — o mais antigo há {d} d em {a}. Confirmar que o ativo está isolado e que há um pedido de trabalho emitido.',
    d_hold:'{n} verificação(ões) pré-arranque com um ponto NÃO OK — o equipamento não deve operar até ser resolvido.',
    d_over:'{n} defeito(s) passaram o prazo da sua prioridade — pior caso: {a}, {d} d de atraso. Reprioritizar ou atribuir recursos.',
    d_health:'{n} ativo(s) têm saúde inferior a {t}%. Planear a reparação ou o âmbito da paragem.',
    d_rul:'{n} ativo(s) têm menos de {y} anos de vida útil restante — o mais baixo: {a}, {l} ano(s). Planear a substituição ou voltar a medir.',
    d_stale:'{n} ativo(s) com defeitos abertos não foram reinspecionados há mais de {s} dias. Verificar se os defeitos continuam presentes.',
    d_qual:'{n} defeito(s) não têm prioridade, constatação ou ação. Complete-os para que estes indicadores sejam fiáveis.',
    d_none:'Nenhuma decisão necessária para os dados registados. Continue a inspecionar.',
    trend_none:'A tendência constrói-se dia a dia, à medida que as inspeções são guardadas e esta página é aberta.', tr_open:'Defeitos abertos', tr_health:'Saúde média %',
    empty:'Ainda não há inspeções registadas neste dispositivo. Faça uma inspeção, importe os ficheiros da sua equipa ou veja os dados de exemplo.', demo:'Ver dados de exemplo',
    exp_csv:'Exportar defeitos (CSV)', exp_json:'Exportar ficheiro de dados', imp_json:'Importar ficheiro de dados', print:'Imprimir / PDF',
    imported:'{n} inspeção(ões) importada(s) do ficheiro.', imp_bad:'Este ficheiro não é um ficheiro de dados do CM Inspect.', csvNone:'Nenhum defeito aberto para exportar.',
    note:'Pontuação = Σ peso dos defeitos (P1 ×10, P2 ×5, P3 ×2, P4 ×1) × 1,5 se em atraso, + (100 − saúde) ÷ 20, × classe A 1,5 / B 1 / C 0,6. Prazos: P1 1 d · P2 7 d · P3 30 d · P4 90 d.',
    note2:'Os números cobrem apenas este dispositivo e os ficheiros importados. Para juntar vários dispositivos, cada pessoa usa “Exportar ficheiro de dados” e o responsável usa “Importar ficheiro de dados”.',
    cls:'Classe de criticidade (A crítico · B importante · C padrão)', openAsset:'Abrir esta lista de verificação', ok:'Bom', worst:'Pior'
  }
  };

  function lang(){ var l = (window.CMI18N && window.CMI18N.lang) || document.documentElement.lang || 'en'; return D[l] ? l : 'en'; }
  function T(k, v){
    var s = (D[lang()] && D[lang()][k] !== undefined) ? D[lang()][k] : (D.en[k] !== undefined ? D.en[k] : k);
    if (v) s = s.replace(/\{(\w+)\}/g, function(m, n){ return v[n] !== undefined ? v[n] : m; });
    return s;
  }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function num(n, dp){ return (dp ? n.toFixed(dp) : String(Math.round(n))).replace('.', lang() === 'en' ? '.' : ','); }

  /* ---------------- Safe storage ---------------- */
  function lsGet(k, def){ try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : def; } catch (e) { return def; } }
  var rawSet = Storage.prototype.setItem;
  function lsSet(k, v){ try { rawSet.call(localStorage, k, JSON.stringify(v)); } catch (e) {} }

  var demo = false, demoModel = null;

  /* ---------------- Collect the latest record per checklist ---------------- */
  function itemCount(eq){
    if (typeof countChecks === 'function') return countChecks(eq);
    return eq.sections.reduce(function(n, s){ return n + (s.items || []).filter(function(i){ return !i.applicableDriveTypes; }).length; }, 0);
  }
  function secTitle(s){ return typeof cleanTitle === 'function' ? cleanTitle(s.title) : String(s.title || '').replace(/^[A-Z0-9]+\.\s*/, ''); }
  function hasData(st){ return st && st.items && Object.keys(st.items).length > 0; }

  function collect(){
    var imp = lsGet(KEYS.imp, {}), out = {}, nImp = 0;
    EQUIPMENT.forEach(function(eq){
      var loc = null; try { loc = typeof readDraft === 'function' ? readDraft(eq) : JSON.parse(localStorage.getItem('draft:' + eq.id) || 'null'); } catch (e) {}
      var im = imp[eq.id], st = loc, src = 'local';
      if (im && (!loc || (im.savedAt || 0) > (loc.savedAt || 0))){ st = im; src = 'imported'; }
      if (hasData(st)){ out[eq.id] = { eq: eq, st: st, src: src }; if (src === 'imported') nImp++; }
    });
    return { recs: out, nImp: nImp };
  }

  /* ---------------- Defect registry (first seen / closed) and history ---------------- */
  function syncRegistry(recs){
    var reg = lsGet(KEYS.reg, {}), now = Date.now();
    Object.keys(recs).forEach(function(id){
      var r = recs[id], st = r.st, ts = st.ts || {};
      r.eq.sections.forEach(function(sec){ (sec.items || []).forEach(function(it){
        var fd = st.header && st.header.f_date ? Date.parse(st.header.f_date) : NaN;
        var v = st.items[it.id], key = id + '|' + it.id, e = reg[key], t = ts[it.id] || st.savedAt || (isFinite(fd) ? fd : now);
        if (v === 'notok'){
          if (!e || e.closed){ reg[key] = { first: (e && e.closed) ? t : (e ? e.first : t), pr: st.priority && st.priority[it.id] || '', closed: null }; }
          else { e.pr = st.priority && st.priority[it.id] || e.pr || ''; if (t < e.first) e.first = t; }
        } else if ((v === 'ok' || v === 'na') && e && !e.closed){
          e.closed = Math.max(t, e.first);
        }
      }); });
    });
    lsSet(KEYS.reg, reg);
    return reg;
  }

  /* ---------------- The KPI model ---------------- */
  function build(recs, reg, hist, periodDays, nImp){
    var now = Date.now(), cut = now - periodDays * DAY;
    var crit = lsGet(KEYS.crit, {});
    var assets = [], defects = [], insp = 0, inspAssets = 0, disc = {};
    CATEGORIES.forEach(function(c){ disc[c.id] = { cat: c, total: 0, insp: 0, hs: [], open: 0, p12: 0, over: 0 }; });
    EQUIPMENT.forEach(function(eq){ if (disc[eq.category]) disc[eq.category].total++; });

    Object.keys(recs).forEach(function(id){
      var r = recs[id], eq = r.eq, st = r.st, h = st.header || {};
      var when = st.savedAt || (h.f_date ? Date.parse(h.f_date) : now);
      var inPeriod = when >= cut; if (inPeriod){ insp++; inspAssets++; if (disc[eq.category]) disc[eq.category].insp++; }
      var health = st.healthScore && typeof st.healthScore.score === 'number' ? st.healthScore.score : null;
      var rul = st.worstRUL && typeof st.worstRUL.remainingLife === 'number' && isFinite(st.worstRUL.remainingLife) ? st.worstRUL.remainingLife : null;
      var a = { eq: eq, st: st, tag: h.f_tag || '', when: when, health: health, rul: rul, rulPt: st.worstRUL && st.worstRUL.pointLabel || '', defects: [], src: r.src,
                crit: crit[eq.id] || '' };
      eq.sections.forEach(function(sec){ (sec.items || []).forEach(function(it){
        if (st.items[it.id] !== 'notok') return;
        var key = eq.id + '|' + it.id, e = reg[key] || {};
        var pr = (st.priority && st.priority[it.id]) || e.pr || '';
        var first = e.first || (st.ts && st.ts[it.id]) || when;
        var age = Math.max(0, (now - first) / DAY), sla = SLA[pr] || SLA.P3;
        var d = { asset: a, eq: eq, it: it, sec: sec, pr: pr, first: first, age: age, sla: sla, over: age > sla, late: Math.max(0, age - sla),
                  finding: (st.findings && st.findings[it.id]) || '', action: (st.corrective && st.corrective[it.id]) || '',
                  photo: !!(st.photos && st.photos[sec.id] && st.photos[sec.id].length) };
        d.complete = !!(pr && d.finding.trim() && d.action.trim());
        a.defects.push(d); defects.push(d);
      }); });
      if (health !== null && disc[eq.category]) disc[eq.category].hs.push(health);
      assets.push(a);
    });

    var byP = { P1: 0, P2: 0, P3: 0, P4: 0, '': 0 }, matrix = { P1: [0,0,0,0], P2: [0,0,0,0], P3: [0,0,0,0], P4: [0,0,0,0], '': [0,0,0,0] };
    var over = 0, complete = 0, hold = 0;
    defects.forEach(function(d){
      byP[d.pr in byP ? d.pr : '']++;
      var b = d.age <= AGE_BUCKETS[0] ? 0 : d.age <= AGE_BUCKETS[1] ? 1 : d.age <= AGE_BUCKETS[2] ? 2 : 3;
      matrix[d.pr in matrix ? d.pr : ''][b]++;
      if (d.over) over++;
      if (d.complete) complete++;
      var dc = disc[d.eq.category]; if (dc){ dc.open++; if (d.pr === 'P1' || d.pr === 'P2') dc.p12++; if (d.over) dc.over++; }
    });
    assets.forEach(function(a){ if (a.eq.category === 'prestart' && a.defects.length) hold++; });

    var hs = assets.filter(function(a){ return a.health !== null; }), avgH = hs.length ? hs.reduce(function(s, a){ return s + a.health; }, 0) / hs.length : null;
    var poor = hs.filter(function(a){ return a.health < HEALTH_POOR; }).length, crit4 = hs.filter(function(a){ return a.health < HEALTH_CRIT; }).length;

    var newP = 0, closedP = 0, onTime = 0, closeDays = 0;
    Object.keys(reg).forEach(function(k){
      var e = reg[k], id = k.split('|')[0]; if (!recs[id]) return;
      if (e.first >= cut) newP++;
      if (e.closed && e.closed >= cut){ closedP++; var dd = (e.closed - e.first) / DAY; closeDays += dd; if (dd <= (SLA[e.pr] || SLA.P3)) onTime++; }
    });

    assets.forEach(function(a){
      var s = 0; a.defects.forEach(function(d){ s += (WEIGHT[d.pr in WEIGHT ? d.pr : ''] || 2) * (d.over ? 1.5 : 1); });
      if (a.health !== null) s += (100 - a.health) / 20;
      if (a.rul !== null && a.rul < RUL_WATCH) s += (RUL_WATCH - a.rul) * 2;
      a.score = s * (CRIT_MULT[a.crit] || 1);
      a.oldest = a.defects.reduce(function(m, d){ return Math.max(m, d.age); }, 0);
      a.worstP = a.defects.reduce(function(m, d){ var o = { P1: 1, P2: 2, P3: 3, P4: 4, '': 5 }; return o[d.pr in o ? d.pr : ''] < m.r ? { r: o[d.pr in o ? d.pr : ''], p: d.pr } : m; }, { r: 9, p: '' }).p;
    });
    var attention = assets.filter(function(a){ return a.defects.length || (a.health !== null && a.health < HEALTH_POOR) || (a.rul !== null && a.rul < RUL_WATCH); })
      .sort(function(x, y){ return y.score - x.score; });

    /* decisions */
    var dec = [];
    var p1 = defects.filter(function(d){ return d.pr === 'P1'; }).sort(function(x, y){ return y.age - x.age; });
    if (p1.length) dec.push({ lvl: 'crit', txt: T('d_p1', { n: p1.length, d: num(p1[0].age), a: p1[0].eq.title + (p1[0].asset.tag ? ' ' + p1[0].asset.tag : '') }) });
    if (hold) dec.push({ lvl: 'crit', txt: T('d_hold', { n: hold }) });
    var ov = defects.filter(function(d){ return d.over && d.pr !== 'P1'; }).sort(function(x, y){ return y.late - x.late; });
    if (ov.length) dec.push({ lvl: 'high', txt: T('d_over', { n: ov.length, a: ov[0].eq.title + (ov[0].asset.tag ? ' ' + ov[0].asset.tag : ''), d: num(ov[0].late) }) });
    if (crit4) dec.push({ lvl: 'high', txt: T('d_health', { n: crit4, t: HEALTH_CRIT }) });
    var rl = assets.filter(function(a){ return a.rul !== null && a.rul < RUL_WATCH; }).sort(function(x, y){ return x.rul - y.rul; });
    if (rl.length) dec.push({ lvl: 'high', txt: T('d_rul', { n: rl.length, y: RUL_WATCH, a: rl[0].eq.title + (rl[0].tag ? ' ' + rl[0].tag : ''), l: num(rl[0].rul, 1) }) });
    var stale = assets.filter(function(a){ return a.defects.length && (now - a.when) / DAY > STALE_DAYS; }).length;
    if (stale) dec.push({ lvl: 'med', txt: T('d_stale', { n: stale, s: STALE_DAYS }) });
    if (defects.length && complete < defects.length) dec.push({ lvl: 'med', txt: T('d_qual', { n: defects.length - complete }) });
    if (!dec.length) dec.push({ lvl: 'ok', txt: T('d_none') });

    return { now: now, periodDays: periodDays, insp: insp, inspAssets: inspAssets, assets: assets, defects: defects, disc: disc, byP: byP, matrix: matrix,
             over: over, complete: complete, hold: hold, avgH: avgH, poor: poor, assessed: hs.length, newP: newP, closedP: closedP, onTime: onTime,
             meanClose: closedP ? closeDays / closedP : null, attention: attention, dec: dec, hist: hist || [], nImp: nImp || 0 };
  }

  /* ---------------- Example data (never saved) ---------------- */
  function demoModel_(periodDays){
    var seed = 20261201; function rnd(){ seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
    var now = Date.now(), recs = {}, reg = {}, per = {}, k;
    CATEGORIES.forEach(function(c){ per[c.id] = 0; });
    EQUIPMENT.forEach(function(eq, idx){
      if (per[eq.category] === undefined || per[eq.category] >= 5 || rnd() > 0.45) return;
      var items = []; eq.sections.forEach(function(s){ (s.items || []).forEach(function(i){ if (!i.applicableDriveTypes) items.push({ s: s, i: i }); }); });
      if (items.length < 6) return; per[eq.category]++;
      var st = { header: { f_tag: 'DEMO-' + (100 + idx), f_checkby: 'Demo inspector' }, items: {}, priority: {}, findings: {}, corrective: {}, photos: {}, ts: {}, savedAt: now - Math.floor(rnd() * 28) * DAY - 3600000 };
      var nd = rnd() < 0.55 ? 1 + Math.floor(rnd() * 3) : 0, bad = {};
      items.forEach(function(x){ st.items[x.i.id] = 'ok'; });
      for (var n = 0; n < nd; n++){ var pick = items[Math.floor(rnd() * items.length)]; bad[pick.i.id] = pick; }
      Object.keys(bad).forEach(function(id){
        var r = rnd(), p = r < 0.08 ? 'P1' : r < 0.35 ? 'P2' : r < 0.75 ? 'P3' : r < 0.93 ? 'P4' : '';
        var age = Math.floor(rnd() * (p === 'P4' ? 120 : p === 'P3' ? 70 : 25)) + 0.5;
        st.items[id] = 'notok'; if (p) st.priority[id] = p; st.ts[id] = now - age * DAY;
        if (rnd() < 0.8){ st.findings[id] = 'Example finding'; st.corrective[id] = rnd() < 0.85 ? 'Example action' : ''; }
        if (rnd() < 0.5) st.photos[bad[id].s.id] = ['x'];
        reg[eq.id + '|' + id] = { first: now - age * DAY, pr: p, closed: null };
      });
      if (eq.healthScoreApplicable !== false){ var sc = Math.max(18, Math.round(96 - nd * (8 + rnd() * 14) - rnd() * 8)); st.healthScore = { score: sc, band: sc >= 80 ? 'good' : sc >= 60 ? 'fair' : sc >= 40 ? 'poor' : 'critical' }; }
      if (eq.category === 'static' && rnd() < 0.5) st.worstRUL = { remainingLife: Math.round((0.6 + rnd() * 6) * 10) / 10, pointLabel: 'TML 3' };
      recs[eq.id] = { eq: eq, st: st, src: 'demo' };
    });
    var ids = Object.keys(recs);
    for (var c = 0; c < 26 && ids.length; c++){      // closed defects
      var rr = recs[ids[Math.floor(rnd() * ids.length)]], itx = rr.eq.sections[0].items && rr.eq.sections[0].items[0]; if (!itx) continue;
      var pr = ['P2', 'P3', 'P3', 'P4', 'P1'][Math.floor(rnd() * 5)], first = now - (3 + rnd() * 25) * DAY, dur = rnd() * (SLA[pr] * 1.7);
      reg['demo' + c + '|x'] = { first: first, pr: pr, closed: Math.min(now - 3600000, first + dur * DAY) };
    }
    Object.keys(reg).forEach(function(kk){ if (kk.indexOf('demo') === 0){ var fake = ids[Math.floor(rnd() * ids.length)]; reg[fake + '|closed' + kk] = reg[kk]; delete reg[kk]; } });
    var hist = [], base = 21, hh = 74; for (k = 11; k >= 0; k--){ hist.push({ t: now - k * 7 * DAY, open: Math.round(base + (11 - k) * 0.7 + rnd() * 4 - 6), health: Math.round(hh - (11 - k) * 0.5 + rnd() * 4) }); }
    return { recs: recs, reg: reg, hist: hist };
  }

  /* ---------------- History (one snapshot per day) ---------------- */
  function recordHistory(m){
    var h = lsGet(KEYS.hist, []), day = new Date(m.now).toISOString().slice(0, 10);
    var snap = { d: day, t: m.now, open: m.defects.length, health: m.avgH === null ? null : Math.round(m.avgH) };
    if (h.length && h[h.length - 1].d === day) h[h.length - 1] = snap; else h.push(snap);
    h = h.slice(-120); lsSet(KEYS.hist, h); return h;
  }

  /* ---------------- Rendering ---------------- */
  var root = null;
  function periodDays(){ var p = parseInt(lsGet(KEYS.per, 30), 10); return [7, 30, 90].indexOf(p) >= 0 ? p : 30; }
  function hband(v){ return v === null ? 'na' : v >= 80 ? 'good' : v >= 60 ? 'fair' : v >= 40 ? 'poor' : 'critical'; }
  function pcls(p){ return p === 'P1' ? 'p1' : p === 'P2' ? 'p2' : p === 'P3' ? 'p3' : p === 'P4' ? 'p4' : 'p0'; }

  function currentModel(){
    var pd = periodDays();
    if (demo){ if (!demoModel) demoModel = demoModel_(pd); return build(demoModel.recs, demoModel.reg, demoModel.hist, pd, 0); }
    var c = collect(), reg = syncRegistry(c.recs), m = build(c.recs, reg, null, pd, c.nImp);
    m.hist = recordHistory(m); m.empty = !Object.keys(c.recs).length; return m;
  }

  function tile(cls, label, big, sub, sevCls){
    return '<div class="dk-tile ' + (sevCls || '') + '"><div class="dk-tl">' + esc(label) + '</div><div class="dk-big">' + big + '</div><div class="dk-ts">' + esc(sub) + '</div></div>';
  }

  function trendSvg(h){
    if (!h || h.length < 2) return '<p class="dk-muted">' + esc(T('trend_none')) + '</p>';
    h = h.slice(-14);
    var W = 300, H = 120, pl = 28, pr = 28, pt = 10, pb = 18, n = h.length;
    var maxO = Math.max.apply(null, h.map(function(x){ return x.open; }).concat([4])), bw = Math.min(16, (W - pl - pr) / n * 0.6);
    function x(i){ return pl + (W - pl - pr) * (n === 1 ? 0.5 : i / (n - 1)); }
    function yo(v){ return pt + (H - pt - pb) * (1 - v / maxO); }
    function yh(v){ return pt + (H - pt - pb) * (1 - v / 100); }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(T('trend')) + '" class="dk-svg">';
    s += '<line x1="' + pl + '" y1="' + (H - pb) + '" x2="' + (W - pr) + '" y2="' + (H - pb) + '" stroke="#c9d1d7"/>';
    h.forEach(function(p, i){ s += '<rect x="' + (x(i) - bw / 2).toFixed(1) + '" y="' + yo(p.open).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1, H - pb - yo(p.open)).toFixed(1) + '" fill="#1b3648" opacity=".85"/>'; });
    var pts = h.map(function(p, i){ return p.health === null || p.health === undefined ? null : x(i).toFixed(1) + ',' + yh(p.health).toFixed(1); }).filter(Boolean).join(' ');
    if (pts) s += '<polyline points="' + pts + '" fill="none" stroke="#e0972c" stroke-width="2.4" stroke-linejoin="round"/>';
    s += '<text x="2" y="' + (pt + 8) + '" font-size="9" fill="#4b5c68">' + maxO + '</text><text x="' + (W - 2) + '" y="' + (pt + 8) + '" font-size="9" fill="#9a6113" text-anchor="end">100</text>';
    function lab(p){ var dt = new Date(p.t || Date.parse(p.d)); return (dt.getDate() < 10 ? '0' : '') + dt.getDate() + '/' + (dt.getMonth() < 9 ? '0' : '') + (dt.getMonth() + 1); }
    s += '<text x="' + pl + '" y="' + (H - 4) + '" font-size="9" fill="#4b5c68">' + lab(h[0]) + '</text><text x="' + (W - pr) + '" y="' + (H - 4) + '" font-size="9" fill="#4b5c68" text-anchor="end">' + lab(h[n - 1]) + '</text></svg>';
    s += '<div class="dk-legend"><span><i class="dk-sw" style="background:#1b3648"></i>' + esc(T('tr_open')) + '</span><span><i class="dk-sw" style="background:#e0972c"></i>' + esc(T('tr_health')) + '</span></div>';
    return s;
  }

  function render(){
    if (!root) return;
    var m = currentModel(), pd = m.periodDays, L = lang(), html = '';
    if (m.empty && !demo){
      root.innerHTML = '<div class="dk-empty"><p>' + esc(T('empty')) + '</p><div class="dk-actions"><button type="button" class="dk-btn primary" data-act="demo">' + esc(T('demo')) + '</button><button type="button" class="dk-btn" data-act="import">' + esc(T('imp_json')) + '</button></div></div>';
      return;
    }
    if (demo) html += '<div class="dk-demo"><span>' + esc(T('demoBar')) + '</span><button type="button" class="dk-btn small" data-act="demooff">' + esc(T('demoOff')) + '</button></div>';

    html += '<div class="dk-scope"><span>' + esc(T('scope', { n: m.insp, a: m.inspAssets, d: pd })) + '</span><span>' + esc(T('src', { i: m.nImp ? T('srcImp', { n: m.nImp }) : '' })) + '</span></div>';

    /* tiles */
    var p1 = m.byP.P1, ovPct = m.defects.length ? Math.round(m.over / m.defects.length * 100) : 0, qual = m.defects.length ? Math.round(m.complete / m.defects.length * 100) : null;
    var actN = p1 + m.hold, ontimePct = m.closedP ? Math.round(m.onTime / m.closedP * 100) : null, net = m.newP - m.closedP;
    html += '<div class="dk-tiles">';
    html += tile('', T('t_act'), '<b>' + actN + '</b>', T('t_act_s', { p1: p1, h: m.hold }), actN ? 'crit' : 'ok');
    html += tile('', T('t_over'), '<b>' + m.over + '</b>', T('t_over_s', { p: ovPct, o: m.defects.length }), m.over ? (ovPct >= 30 ? 'crit' : 'high') : 'ok');
    html += tile('', T('t_health'), '<b>' + (m.avgH === null ? '—' : num(m.avgH) + '%') + '</b>', T('t_health_s', { n: m.poor, t: HEALTH_POOR, a: m.assessed }), m.avgH === null ? '' : (m.avgH >= 80 ? 'ok' : m.avgH >= 60 ? 'med' : 'high'));
    html += tile('', T('t_back'), '<b>' + m.defects.length + '</b><em class="dk-delta ' + (net > 0 ? 'up' : net < 0 ? 'down' : '') + '">' + (net > 0 ? '▲ ' + net : net < 0 ? '▼ ' + Math.abs(net) : '= 0') + '</em>', T('t_back_s', { n: m.newP, c: m.closedP }), net > 0 ? 'high' : '');
    html += tile('', T('t_ontime'), '<b>' + (ontimePct === null ? '—' : ontimePct + '%') + '</b>', ontimePct === null ? T('t_ontime_none') : T('t_ontime_s', { c: m.closedP, d: num(m.meanClose, 1) }), ontimePct === null ? '' : (ontimePct >= 80 ? 'ok' : ontimePct >= 60 ? 'med' : 'high'));
    html += tile('', T('t_qual'), '<b>' + (qual === null ? '—' : qual + '%') + '</b>', T('t_qual_s'), qual === null ? '' : (qual >= 90 ? 'ok' : qual >= 70 ? 'med' : 'high'));
    html += '</div>';

    /* row 2 */
    html += '<div class="dk-grid">';
    html += '<section class="dk-card dk-dec"><h2>' + esc(T('dec')) + '</h2><ul class="dk-declist">' + m.dec.slice(0, 5).map(function(d){ return '<li class="' + d.lvl + '"><span class="dk-dot"></span><span>' + esc(d.txt) + '</span></li>'; }).join('') + '</ul></section>';

    var cols = [T('c7'), T('c30'), T('c90'), T('c91')], rows = [['P1', T('p1')], ['P2', T('p2')], ['P3', T('p3')], ['P4', T('p4')], ['', T('p0')]];
    html += '<section class="dk-card dk-mat"><h2>' + esc(T('mat')) + '</h2><table class="dk-table dk-matrix"><thead><tr><th></th>' + cols.map(function(c){ return '<th>' + esc(c) + '</th>'; }).join('') + '<th>' + esc(T('tot')) + '</th></tr></thead><tbody>';
    rows.forEach(function(r){
      var arr = m.matrix[r[0]], tot = arr[0] + arr[1] + arr[2] + arr[3], sla = SLA[r[0]] || SLA.P3;
      html += '<tr><th class="dk-rowh"><span class="dk-pill ' + pcls(r[0]) + '">' + esc(r[1]) + '</span></th>' + arr.map(function(v, b){
        var lo = b === 0 ? 0 : AGE_BUCKETS[b - 1] + 1, overdue = v && lo > sla; return '<td class="' + (v ? (overdue ? 'hot' : 'has') : 'zero') + '">' + (v || '·') + '</td>'; }).join('') + '<td class="dk-sum">' + tot + '</td></tr>';
    });
    html += '</tbody></table></section>';

    html += '<section class="dk-card dk-trend"><h2>' + esc(T('trend')) + '</h2>' + trendSvg(m.hist) + '</section>';
    html += '</div>';

    /* row 3 */
    html += '<div class="dk-grid g2">';
    html += '<section class="dk-card"><h2>' + esc(T('disc')) + '</h2><table class="dk-table dk-disc"><thead><tr><th class="l">' + esc(T('h_disc')) + '</th><th>' + esc(T('h_insp')) + '</th><th>' + esc(T('h_health')) + '</th><th>' + esc(T('h_open')) + '</th><th>' + esc(T('h_p12')) + '</th><th>' + esc(T('h_over')) + '</th></tr></thead><tbody>';
    CATEGORIES.forEach(function(c){
      var d = m.disc[c.id]; if (!d || !d.total) return;
      var avg = d.hs.length ? d.hs.reduce(function(a, b){ return a + b; }, 0) / d.hs.length : null;
      html += '<tr class="dk-click" data-cat="' + esc(c.id) + '" tabindex="0"><td class="l">' + esc(c.title) + '</td><td>' + d.insp + '<small>/' + d.total + '</small></td><td>' +
        (avg === null ? '<span class="dk-muted">—</span>' : '<span class="dk-bar"><i class="' + hband(avg) + '" style="width:' + Math.round(avg) + '%"></i></span><b>' + num(avg) + '</b>') +
        '</td><td>' + (d.open || '<span class="dk-muted">0</span>') + '</td><td class="' + (d.p12 ? 'dk-red' : '') + '">' + d.p12 + '</td><td class="' + (d.over ? 'dk-red' : '') + '">' + d.over + '</td></tr>';
    });
    html += '</tbody></table></section>';

    html += '<section class="dk-card"><h2>' + esc(T('att')) + '</h2><table class="dk-table dk-att"><thead><tr><th class="l">' + esc(T('h_asset')) + '</th><th>' + esc(T('h_def')) + '</th><th>' + esc(T('h_old')) + '</th><th>' + esc(T('h_health')) + '</th><th>' + esc(T('rul')) + '</th><th title="' + esc(T('cls')) + '">' + esc(T('h_cls')) + '</th><th>' + esc(T('h_score')) + '</th></tr></thead><tbody>';
    m.attention.slice(0, 8).forEach(function(a, i){
      var sel = ['', 'A', 'B', 'C'].map(function(c){ return '<option value="' + c + '"' + (a.crit === c ? ' selected' : '') + '>' + (c || '—') + '</option>'; }).join('');
      html += '<tr class="dk-click" data-eq="' + esc(a.eq.id) + '" tabindex="0" title="' + esc(T('openAsset')) + '"><td class="l"><b>' + esc(a.eq.title) + '</b>' + (a.tag ? ' <span class="dk-tag">' + esc(a.tag) + '</span>' : '') + '</td><td>' +
        (a.defects.length ? '<span class="dk-pill ' + pcls(a.worstP) + '">' + (a.worstP || '?') + '</span> ' + a.defects.length : '<span class="dk-muted">0</span>') + '</td><td>' + (a.defects.length ? num(a.oldest) + ' ' + esc(T('d')) : '<span class="dk-muted">—</span>') +
        '</td><td>' + (a.health === null ? '<span class="dk-muted">—</span>' : '<span class="dk-hv ' + hband(a.health) + '">' + num(a.health) + '%</span>') + '</td><td>' + (a.rul === null ? '<span class="dk-muted">—</span>' : '<span class="' + (a.rul < RUL_WATCH ? 'dk-red' : '') + '">' + num(a.rul, 1) + ' ' + esc(T('yr')) + '</span>') +
        '</td><td><select class="dk-cls" data-crit="' + esc(a.eq.id) + '" aria-label="' + esc(T('cls')) + '">' + sel + '</select></td><td class="dk-sc">' + num(a.score, 1) + '</td></tr>';
    });
    if (!m.attention.length) html += '<tr><td class="l dk-muted" colspan="7">' + esc(T('ok')) + '</td></tr>';
    html += '</tbody></table></section>';
    html += '</div>';

    html += '<div class="dk-foot no-print"><div class="dk-actions"><button type="button" class="dk-btn" data-act="csv">' + esc(T('exp_csv')) + '</button><button type="button" class="dk-btn" data-act="json">' + esc(T('exp_json')) + '</button><button type="button" class="dk-btn" data-act="import">' + esc(T('imp_json')) + '</button><button type="button" class="dk-btn primary" data-act="print">' + esc(T('print')) + '</button>' + (demo ? '' : '<button type="button" class="dk-btn ghost" data-act="demo">' + esc(T('demo')) + '</button>') + '</div></div>';
    html += '<p class="dk-note">' + esc(T('note')) + '</p><p class="dk-note">' + esc(T('note2')) + '</p>';
    root.innerHTML = html;
    var ps = document.getElementById('dkPeriod'); if (ps) ps.value = String(pd);
    lastModel = m;
  }
  var lastModel = null;

  /* ---------------- Actions ---------------- */
  function toast(msg){ if (typeof showToast === 'function') showToast(msg); else alert(msg); }
  function download(name, text, type){
    var b = new Blob([text], { type: type }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }
  function csvCell(v){ v = String(v == null ? '' : v).replace(/\r?\n/g, ' '); return /[",;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function exportCsv(){
    var m = lastModel; if (!m || !m.defects.length){ toast(T('csvNone')); return; }
    var head = ['Checklist', 'Tag', 'Discipline', 'Section', 'Item', 'Priority', 'Age (days)', 'Deadline', 'Overdue', 'Finding', 'Corrective action', 'Inspector', 'Inspection date', 'Work order', 'Source'];
    var lines = [head.join(',')];
    m.defects.slice().sort(function(a, b){ return (a.pr || 'Z').localeCompare(b.pr || 'Z') || b.age - a.age; }).forEach(function(d){
      var h = d.asset.st.header || {};
      lines.push([d.eq.title, d.asset.tag, d.eq.category, secTitle(d.sec), d.it.label, d.pr || '', d.age.toFixed(1), new Date(d.first + d.sla * DAY).toISOString().slice(0, 10), d.over ? 'YES' : 'no', d.finding, d.action, h.f_checkby || '', h.f_date || '', h.f_wo || '', d.asset.src].map(csvCell).join(','));
    });
    download('cm-inspect-open-defects-' + new Date().toISOString().slice(0, 10) + '.csv', '﻿' + lines.join('\r\n'), 'text/csv;charset=utf-8');
  }
  function exportJson(){
    var c = collect(), recs = {};
    Object.keys(c.recs).forEach(function(id){
      var st = JSON.parse(JSON.stringify(c.recs[id].st)); Object.keys(st.photos || {}).forEach(function(k){ st.photos[k] = (st.photos[k] || []).map(function(){ return 'x'; }); });
      recs[id] = st;
    });
    download('cm-inspect-data-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify({ cmInspect: 1, exported: Date.now(), records: recs }), 'application/json');
  }
  function importJson(file){
    var fr = new FileReader();
    fr.onload = function(){
      var obj; try { obj = JSON.parse(fr.result); } catch (e) { toast(T('imp_bad')); return; }
      if (!obj || obj.cmInspect !== 1 || !obj.records){ toast(T('imp_bad')); return; }
      var imp = lsGet(KEYS.imp, {}), n = 0;
      Object.keys(obj.records).forEach(function(id){
        var st = obj.records[id]; if (!hasData(st) || !EQUIPMENT.some(function(e){ return e.id === id; })) return;
        if (!imp[id] || (st.savedAt || 0) >= (imp[id].savedAt || 0)){ imp[id] = st; n++; }
      });
      lsSet(KEYS.imp, imp); toast(T('imported', { n: n })); render();
    };
    fr.readAsText(file);
  }
  function openAsset(id){
    var eq = EQUIPMENT.filter(function(e){ return e.id === id; })[0]; if (!eq) return;
    if (!demo){
      try {
        var has = localStorage.getItem('draft:' + id), imp = lsGet(KEYS.imp, {})[id];
        if (!has && imp){ var cp = JSON.parse(JSON.stringify(imp)); cp.photos = {}; rawSet.call(localStorage, 'draft:' + id, JSON.stringify(cp)); }
      } catch (e) {}
    }
    hide(); openCategory(CATEGORIES.filter(function(c){ return c.id === eq.category; })[0]); openEquipment(eq);
  }

  /* ---------------- View handling ---------------- */
  function hide(){ var v = document.getElementById('dashView'); if (v) v.style.display = 'none'; }
  function open(){
    ['hubView', 'catView', 'formView'].forEach(function(id){ var e = document.getElementById(id); if (e) e.style.display = 'none'; });
    document.getElementById('dashView').style.display = 'block'; window.scrollTo(0, 0); render();
  }
  function close(){
    hide(); demo = false; demoModel = null;
    var h = document.getElementById('hubView'); if (h) h.style.display = 'block';
    if (typeof renderHub === 'function') renderHub(); labels(); window.scrollTo(0, 0);
  }

  function labels(){
    var b = document.getElementById('btnDash');
    if (b) b.innerHTML = '<span class="dash-btn-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg></span><span class="dash-btn-tx"><b>' + esc(T('btn')) + '</b><small>' + esc(T('btnSub')) + '</small></span>';
    var t = document.getElementById('dkTitle'); if (t) t.textContent = T('title');
    var s = document.getElementById('dkSub'); if (s) s.textContent = T('sub');
    var bk = document.getElementById('dkBackTx'); if (bk) bk.textContent = T('back');
    var pl = document.getElementById('dkPeriodLbl'); if (pl) pl.textContent = T('period');
    var ps = document.getElementById('dkPeriod'); if (ps){ var o = ps.options; o[0].text = T('p7'); o[1].text = T('p30'); o[2].text = T('p90'); }
  }

  function init(){
    root = document.getElementById('dkRoot'); if (!root) return;
    var btn = document.getElementById('btnDash'); if (btn) btn.addEventListener('click', open);
    document.getElementById('dkBack').addEventListener('click', close);
    document.getElementById('dkPeriod').addEventListener('change', function(){ lsSet(KEYS.per, parseInt(this.value, 10)); if (demo) demoModel = null; render(); });
    var fi = document.getElementById('dkFile'); fi.addEventListener('change', function(){ if (fi.files && fi.files[0]) importJson(fi.files[0]); fi.value = ''; });
    root.addEventListener('click', function(e){
      var t = e.target; if (t.closest && t.closest('select')) return;
      var act = t.closest && t.closest('[data-act]');
      if (act){ var a = act.getAttribute('data-act');
        if (a === 'csv') exportCsv(); else if (a === 'json') exportJson(); else if (a === 'import') fi.click(); else if (a === 'print') window.print();
        else if (a === 'demo'){ demo = true; demoModel = null; render(); window.scrollTo(0, 0); } else if (a === 'demooff'){ demo = false; demoModel = null; render(); }
        return; }
      var row = t.closest && t.closest('tr[data-eq]'); if (row){ openAsset(row.getAttribute('data-eq')); return; }
      var dr = t.closest && t.closest('tr[data-cat]'); if (dr){ var cat = CATEGORIES.filter(function(c){ return c.id === dr.getAttribute('data-cat'); })[0]; if (cat){ hide(); openCategory(cat); } }
    });
    root.addEventListener('keydown', function(e){ if (e.key === 'Enter'){ var row = e.target.closest && e.target.closest('tr.dk-click'); if (row) row.click(); } });
    root.addEventListener('change', function(e){
      var s = e.target; if (s.getAttribute && s.getAttribute('data-crit')){ var c = lsGet(KEYS.crit, {}); if (s.value) c[s.getAttribute('data-crit')] = s.value; else delete c[s.getAttribute('data-crit')]; lsSet(KEYS.crit, c); render(); }
    });
    /* re-draw in the new language */
    new MutationObserver(function(){ labels(); if (document.getElementById('dashView').style.display !== 'none') render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    /* keep the history and registry current while inspections are saved (debounced, no UI) */
    var tmr = null;
    Storage.prototype.setItem = function(k, v){
      rawSet.call(this, k, v);
      if (this === localStorage && typeof k === 'string' && k.indexOf('draft:') === 0 && !demo){ clearTimeout(tmr); tmr = setTimeout(function(){ try { var c = collect(); var reg = syncRegistry(c.recs); recordHistory(build(c.recs, reg, null, 30, c.nImp)); } catch (e) {} }, 2500); }
    };
    labels();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.CMIDash = { open: open, close: close, render: render, model: function(){ return lastModel; } };
})();
