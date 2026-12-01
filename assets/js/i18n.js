/* CM Inspect — assets/js/i18n.js
   Interface translation layer (10 languages): English, Français, Español, Português,
   Deutsch, Italiano, 中文, 日本語, العربية, Русский.

   How it works
   - The application itself is written in English and is NOT modified. This file
     translates the interface text (menus, buttons, labels, messages) at display time
     by looking each English phrase up in the tables below.
   - The checklist content itself (check points, acceptance criteria, section titles,
     equipment names) stays in English: it is the controlled technical wording.
   - The PDF report stays in English (controlled record; the built-in PDF fonts
     cannot draw Chinese, Japanese, Arabic or Cyrillic characters).
   - Choice is remembered on the device (localStorage "cmi_lang"). A link can force a
     language with ?lang=fr (any of: en fr es pt de it zh ja ar ru).
   Language order inside each row:  fr, es, pt, de, it, zh, ja, ar, ru
   © Uranium Plant — internal use only. */
(function(){
  'use strict';

  var ORDER = ['fr','es','pt','de','it','zh','ja','ar','ru'];
  var LANGS = [['en','English'],['fr','Français'],['es','Español'],['pt','Português'],['de','Deutsch'],['it','Italiano'],['zh','中文'],['ja','日本語'],['ar','العربية'],['ru','Русский']];
  var RTL = { ar: true };

  /* ---------------------------------------------------------------------
     1. EXACT PHRASES   [English, fr, es, pt, de, it, zh, ja, ar, ru]
     --------------------------------------------------------------------- */
  var ROWS = [
    /* ---- Home page ---- */
    ["CM Inspect — Condition Monitoring & Inspection Checklists",
      "CM Inspect — Surveillance de l’état et listes de contrôle d’inspection",
      "CM Inspect — Monitoreo de condición y listas de verificación de inspección",
      "CM Inspect — Monitoramento de condição e listas de verificação de inspeção",
      "CM Inspect — Zustandsüberwachung und Inspektions-Checklisten",
      "CM Inspect — Monitoraggio delle condizioni e checklist di ispezione",
      "CM Inspect — 状态监测与检查清单",
      "CM Inspect — 状態監視・点検チェックリスト",
      "CM Inspect — مراقبة الحالة وقوائم الفحص",
      "CM Inspect — Мониторинг состояния и контрольные листы осмотра"],
    ["Condition monitoring and inspection checklists for static, rotating, electrical, safety, gen set, mobile crusher and mobile equipment, with PDF reports.",
      "Listes de contrôle de surveillance de l’état et d’inspection pour équipements statiques, tournants, électriques, de sécurité, groupes électrogènes, concasseur mobile et engins mobiles, avec rapports PDF.",
      "Listas de verificación de monitoreo de condición e inspección para equipos estáticos, rotativos, eléctricos, de seguridad, grupos electrógenos, trituradora móvil y equipos móviles, con informes PDF.",
      "Listas de verificação de monitoramento de condição e inspeção para equipamentos estáticos, rotativos, elétricos, de segurança, grupos geradores, britador móvel e equipamentos móveis, com relatórios em PDF.",
      "Checklisten zur Zustandsüberwachung und Inspektion für statische, rotierende, elektrische und Sicherheitsanlagen, Generatoren, mobile Brecher und mobile Geräte, mit PDF-Berichten.",
      "Checklist di monitoraggio delle condizioni e ispezione per apparecchiature statiche, rotanti, elettriche, di sicurezza, gruppi elettrogeni, frantoio mobile e mezzi mobili, con report PDF.",
      "涵盖静设备、转动设备、电气、安全、发电机组、移动破碎机和移动设备的状态监测与检查清单，并可生成 PDF 报告。",
      "静止機器、回転機器、電気、安全、発電機、移動式破砕機、移動機器向けの状態監視・点検チェックリスト（PDFレポート付き）。",
      "قوائم فحص ومراقبة الحالة للمعدات الثابتة والدوّارة والكهربائية والسلامة ومولّدات الكهرباء والكسّارة المتنقلة والمعدات المتحركة، مع تقارير PDF.",
      "Контрольные листы мониторинга состояния и осмотра статического, вращающегося, электрического оборудования, систем безопасности, генераторных установок, мобильной дробилки и мобильной техники с PDF-отчётами."],
    ["· Engineering Department · Asset Health & Integrity",
      "· Département d’ingénierie · Santé et intégrité des actifs",
      "· Departamento de Ingeniería · Salud e integridad de activos",
      "· Departamento de Engenharia · Saúde e integridade de ativos",
      "· Technikabteilung · Anlagenzustand und Integrität",
      "· Reparto di ingegneria · Salute e integrità degli asset",
      "· 工程部 · 资产健康与完整性",
      "· エンジニアリング部 · 資産の健全性と完全性",
      "· قسم الهندسة · سلامة الأصول وسلامتها الهيكلية",
      "· Инженерный отдел · Состояние и целостность активов"],
    ["Condition monitoring & inspection checklists",
      "Surveillance de l’état et listes de contrôle d’inspection",
      "Monitoreo de condición y listas de verificación de inspección",
      "Monitoramento de condição e listas de verificação de inspeção",
      "Zustandsüberwachung und Inspektions-Checklisten",
      "Monitoraggio delle condizioni e checklist di ispezione",
      "状态监测与检查清单",
      "状態監視・点検チェックリスト",
      "مراقبة الحالة وقوائم الفحص",
      "Мониторинг состояния и контрольные листы осмотра"],
    ["One place for every field inspection on site. Check each point against a written acceptance standard, record readings and photos, and hand over a signed PDF report with defects and a health score.",
      "Un seul endroit pour toutes les inspections de terrain du site. Vérifiez chaque point par rapport à une norme d’acceptation écrite, enregistrez mesures et photos, puis remettez un rapport PDF signé avec les défauts et un indice de santé.",
      "Un solo lugar para todas las inspecciones de campo del sitio. Verifique cada punto contra un criterio de aceptación escrito, registre mediciones y fotos, y entregue un informe PDF firmado con los defectos y un índice de salud.",
      "Um único lugar para todas as inspeções de campo na planta. Verifique cada ponto conforme um critério de aceitação escrito, registre medições e fotos e entregue um relatório PDF assinado com os defeitos e um índice de saúde.",
      "Ein Ort für jede Inspektion vor Ort. Prüfen Sie jeden Punkt anhand eines schriftlichen Abnahmekriteriums, erfassen Sie Messwerte und Fotos und übergeben Sie einen unterschriebenen PDF-Bericht mit Mängeln und Gesundheitsindex.",
      "Un unico posto per tutte le ispezioni sul campo in sito. Verifica ogni punto rispetto a un criterio di accettazione scritto, registra misure e foto e consegna un report PDF firmato con i difetti e un indice di salute.",
      "现场所有巡检集中在一处。对照书面验收标准逐项检查，记录读数和照片，并交付带有缺陷清单和健康评分的签字 PDF 报告。",
      "現場のあらゆる点検を一か所に。書面の合格基準に照らして各項目を確認し、測定値と写真を記録し、不具合と健全度スコア付きの署名済みPDFレポートを提出します。",
      "مكان واحد لكل عمليات الفحص الميداني في الموقع. افحص كل بند وفق معيار قبول مكتوب، وسجّل القراءات والصور، وسلّم تقرير PDF موقّعاً يتضمن العيوب ومؤشر الحالة.",
      "Единое место для всех полевых осмотров на объекте. Проверяйте каждый пункт по письменному критерию приёмки, записывайте показания и фото и передавайте подписанный PDF-отчёт с дефектами и оценкой состояния."],
    ["Find a checklist — pump, PSV, haul truck prestart, 1000 h service…",
      "Trouver une liste — pompe, PSV, prédémarrage camion, entretien 1000 h…",
      "Buscar una lista — bomba, PSV, preoperacional de camión, servicio 1000 h…",
      "Buscar uma lista — bomba, PSV, pré-partida de caminhão, revisão 1000 h…",
      "Checkliste suchen — Pumpe, PSV, Vorstartkontrolle Muldenkipper, 1000-h-Service…",
      "Cerca una checklist — pompa, PSV, prestart dumper, servizio 1000 h…",
      "查找检查表 — 泵、PSV、矿卡班前检查、1000 小时保养…",
      "チェックリストを検索 — ポンプ、PSV、ダンプトラック始業前点検、1000時間整備…",
      "ابحث عن قائمة فحص — مضخة، PSV، فحص ما قبل التشغيل لشاحنة، صيانة 1000 ساعة…",
      "Найти чек-лист — насос, PSV, предрейсовый осмотр самосвала, ТО 1000 ч…"],
    ["Search checklists","Rechercher des listes","Buscar listas","Pesquisar listas","Checklisten durchsuchen","Cerca checklist","搜索检查表","チェックリストを検索","البحث في القوائم","Поиск чек-листов"],
    ["Clear search","Effacer la recherche","Borrar búsqueda","Limpar pesquisa","Suche löschen","Cancella ricerca","清除搜索","検索をクリア","مسح البحث","Очистить поиск"],
    ["checklists","listes de contrôle","listas de verificación","listas de verificação","Checklisten","checklist","份检查表","件のチェックリスト","قائمة فحص","чек-листов"],
    ["check points","points de contrôle","puntos de control","pontos de verificação","Prüfpunkte","punti di controllo","个检查点","件のチェック項目","نقطة فحص","пунктов проверки"],
    ["disciplines","disciplines","disciplinas","disciplinas","Fachbereiche","discipline","个专业","分野","تخصصات","дисциплин"],
    ["Works on phone, tablet and PC","Fonctionne sur téléphone, tablette et PC","Funciona en teléfono, tableta y PC","Funciona em celular, tablet e PC","Läuft auf Smartphone, Tablet und PC","Funziona su telefono, tablet e PC","支持手机、平板和电脑","スマートフォン、タブレット、PCで利用可能","يعمل على الهاتف والجهاز اللوحي والحاسوب","Работает на телефоне, планшете и ПК"],
    ["Results","Résultats","Resultados","Resultados","Ergebnisse","Risultati","结果","結果","النتائج","Результаты"],
    ["Continue where you left off","Reprendre là où vous vous étiez arrêté","Continúe donde lo dejó","Continue de onde parou","Dort weitermachen, wo Sie aufgehört haben","Riprendi da dove avevi lasciato","继续上次的工作","前回の続きから再開","تابع من حيث توقفت","Продолжить с того места, где вы остановились"],
    ["Inspections started on this device. Drafts are saved automatically.","Inspections commencées sur cet appareil. Les brouillons sont enregistrés automatiquement.","Inspecciones iniciadas en este dispositivo. Los borradores se guardan automáticamente.","Inspeções iniciadas neste dispositivo. Os rascunhos são salvos automaticamente.","Auf diesem Gerät begonnene Inspektionen. Entwürfe werden automatisch gespeichert.","Ispezioni avviate su questo dispositivo. Le bozze vengono salvate automaticamente.","在此设备上开始的检查。草稿会自动保存。","この端末で開始した点検です。下書きは自動保存されます。","عمليات فحص بدأت على هذا الجهاز. تُحفظ المسودات تلقائياً.","Осмотры, начатые на этом устройстве. Черновики сохраняются автоматически."],
    ["Choose a discipline","Choisir une discipline","Elija una disciplina","Escolha uma disciplina","Fachbereich wählen","Scegli una disciplina","选择专业","分野を選択","اختر التخصص","Выберите дисциплину"],
    ["Each discipline holds checklists written for the equipment on site.","Chaque discipline regroupe des listes rédigées pour les équipements du site.","Cada disciplina contiene listas redactadas para los equipos del sitio.","Cada disciplina reúne listas elaboradas para os equipamentos da planta.","Jeder Fachbereich enthält Checklisten für die Anlagen vor Ort.","Ogni disciplina contiene checklist scritte per le apparecchiature del sito.","每个专业包含针对现场设备编写的检查表。","各分野には、現場の設備向けに作成されたチェックリストが含まれます。","يضم كل تخصص قوائم فحص مكتوبة للمعدات الموجودة في الموقع.","Каждая дисциплина содержит чек-листы для оборудования на объекте."],
    ["How an inspection works","Comment fonctionne une inspection","Cómo funciona una inspección","Como funciona uma inspeção","So funktioniert eine Inspektion","Come funziona un’ispezione","检查流程","点検の流れ","كيف تتم عملية الفحص","Как проходит осмотр"],
    ["The same three steps on a phone in the field or a PC in the office.","Les mêmes trois étapes sur un téléphone sur le terrain ou un PC au bureau.","Los mismos tres pasos en un teléfono en campo o en un PC en la oficina.","Os mesmos três passos num celular no campo ou num PC no escritório.","Dieselben drei Schritte auf dem Smartphone im Feld oder am PC im Büro.","Gli stessi tre passaggi su un telefono sul campo o su un PC in ufficio.","无论是在现场用手机还是在办公室用电脑，都是同样的三个步骤。","現場のスマートフォンでも事務所のPCでも、同じ3つのステップです。","الخطوات الثلاث نفسها على الهاتف في الميدان أو الحاسوب في المكتب.","Одни и те же три шага — на телефоне в поле или на ПК в офисе."],
    ["Select the asset","Sélectionner l’équipement","Seleccionar el equipo","Selecionar o equipamento","Anlage auswählen","Seleziona l’apparecchiatura","选择设备","設備を選択","اختر المعدة","Выберите оборудование"],
    ["Search or pick the discipline, open the checklist, and enter the tag, work order (or scan its QR code) and inspector.","Recherchez ou choisissez la discipline, ouvrez la liste, puis saisissez le repère, l’ordre de travail (ou scannez son code QR) et l’inspecteur.","Busque o elija la disciplina, abra la lista e ingrese el tag, la orden de trabajo (o escanee su código QR) y el inspector.","Pesquise ou escolha a disciplina, abra a lista e informe a tag, a ordem de serviço (ou leia o QR code) e o inspetor.","Fachbereich suchen oder wählen, Checkliste öffnen und Kennzeichen, Arbeitsauftrag (oder QR-Code scannen) und Prüfer eingeben.","Cerca o scegli la disciplina, apri la checklist e inserisci tag, ordine di lavoro (o scansiona il QR code) e ispettore.","搜索或选择专业，打开检查表，输入设备位号、工单（或扫描其二维码）和检查人。","分野を検索または選択し、チェックリストを開いて、タグ、作業指示（またはQRコードをスキャン）、点検者を入力します。","ابحث عن التخصص أو اختره، افتح القائمة، ثم أدخل رمز المعدة وأمر العمل (أو امسح رمز QR) واسم المفتش.","Найдите или выберите дисциплину, откройте чек-лист и введите тег, наряд-заказ (или отсканируйте его QR-код) и инспектора."],
    ["Inspect and record","Inspecter et enregistrer","Inspeccionar y registrar","Inspecionar e registrar","Prüfen und erfassen","Ispeziona e registra","检查并记录","点検と記録","افحص وسجّل","Осматривайте и записывайте"],
    ["Mark each point OK, NOT OK or N/A against its acceptance standard. NOT OK points need a finding and a corrective action. Add readings, thickness and photos. Everything saves as you go.","Marquez chaque point OK, NON OK ou S/O selon sa norme d’acceptation. Les points NON OK exigent un constat et une action corrective. Ajoutez mesures, épaisseurs et photos. Tout est enregistré au fur et à mesure.","Marque cada punto como OK, NO OK o N/A según su criterio de aceptación. Los puntos NO OK requieren un hallazgo y una acción correctiva. Agregue mediciones, espesores y fotos. Todo se guarda sobre la marcha.","Marque cada ponto como OK, NÃO OK ou N/A conforme seu critério de aceitação. Pontos NÃO OK exigem uma constatação e uma ação corretiva. Adicione medições, espessuras e fotos. Tudo é salvo automaticamente.","Markieren Sie jeden Punkt als i. O., NICHT i. O. oder n. z. gemäß seinem Abnahmekriterium. Bei NICHT i. O. sind Befund und Korrekturmaßnahme erforderlich. Fügen Sie Messwerte, Wanddicken und Fotos hinzu. Alles wird laufend gespeichert.","Segna ogni punto OK, NON OK o N/D in base al criterio di accettazione. I punti NON OK richiedono un rilievo e un’azione correttiva. Aggiungi letture, spessori e foto. Tutto viene salvato man mano.","按验收标准将每一项标记为“合格”“不合格”或“不适用”。不合格项需填写发现和纠正措施。可添加读数、厚度和照片。所有内容随填随存。","合格基準に照らして各項目を「OK」「NG」「対象外」に設定します。NG項目には所見と是正措置が必要です。測定値、肉厚、写真を追加できます。入力内容は随時自動保存されます。","علّم كل بند بـ «مقبول» أو «غير مقبول» أو «غير منطبق» وفق معيار القبول. تتطلب البنود غير المقبولة ملاحظة وإجراءً تصحيحياً. أضف القراءات والسماكة والصور. يتم الحفظ تلقائياً أثناء العمل.","Отмечайте каждый пункт как «ОК», «НЕ ОК» или «Н/П» по критерию приёмки. Для пунктов «НЕ ОК» нужны замечание и корректирующее действие. Добавляйте показания, толщину и фото. Всё сохраняется автоматически."],
    ["Report and act","Rapporter et agir","Informar y actuar","Relatar e agir","Berichten und handeln","Riporta e agisci","报告与处理","報告と対応","أبلغ وتصرّف","Отчёт и действия"],
    ["Download the PDF report with defects listed first, the health score and remaining life, and a sign-off block. Raise each defect as a Pronto work request.","Téléchargez le rapport PDF avec les défauts en tête, l’indice de santé, la durée de vie restante et un bloc de validation. Créez chaque défaut comme demande de travail dans Pronto.","Descargue el informe PDF con los defectos al principio, el índice de salud, la vida remanente y un bloque de firmas. Registre cada defecto como solicitud de trabajo en Pronto.","Baixe o relatório PDF com os defeitos em primeiro lugar, o índice de saúde, a vida remanescente e um bloco de assinaturas. Abra cada defeito como solicitação de serviço no Pronto.","Laden Sie den PDF-Bericht mit den Mängeln zuerst, dem Gesundheitsindex, der Restlebensdauer und einem Freigabeblock herunter. Legen Sie jeden Mangel als Arbeitsanforderung in Pronto an.","Scarica il report PDF con i difetti in evidenza, l’indice di salute, la vita residua e un blocco di firme. Apri ogni difetto come richiesta di lavoro in Pronto.","下载 PDF 报告：缺陷优先列出，含健康评分、剩余寿命和签字栏。每个缺陷请在 Pronto 中提交为工作申请。","不具合を先頭に、健全度スコア、残存寿命、署名欄を含むPDFレポートをダウンロードします。各不具合はProntoで作業依頼として起票してください。","نزّل تقرير PDF الذي يعرض العيوب أولاً مع مؤشر الحالة والعمر المتبقي وخانة التوقيع. سجّل كل عيب كطلب عمل في Pronto.","Скачайте PDF-отчёт: сначала дефекты, затем оценка состояния, остаточный ресурс и блок подписей. Каждый дефект оформляйте как заявку на работы в Pronto."],
    ["Built on recognised standards","Fondé sur des normes reconnues","Basado en normas reconocidas","Baseado em normas reconhecidas","Auf anerkannten Normen aufgebaut","Basato su standard riconosciuti","基于公认标准","認められた規格に基づく","مبني على معايير معترف بها","Основано на признанных стандартах"],
    ["Acceptance criteria are taken from these codes and from OEM manuals for the site equipment.","Les critères d’acceptation proviennent de ces codes et des manuels constructeur des équipements du site.","Los criterios de aceptación provienen de estos códigos y de los manuales del fabricante de los equipos del sitio.","Os critérios de aceitação vêm destes códigos e dos manuais do fabricante dos equipamentos da planta.","Die Abnahmekriterien stammen aus diesen Regelwerken und aus den Herstellerhandbüchern der Anlagen vor Ort.","I criteri di accettazione derivano da questi codici e dai manuali del costruttore delle apparecchiature del sito.","验收标准取自这些规范以及现场设备的原厂手册。","合格基準は、これらの規格および現場設備のメーカー取扱説明書に基づいています。","استُمدت معايير القبول من هذه المدونات ومن أدلة الشركة المصنّعة لمعدات الموقع.","Критерии приёмки взяты из этих норм и руководств изготовителей оборудования объекта."],
    ["© 2026 Uranium Plant — internal use only, not for distribution · CM Inspect","© 2026 Uranium Plant — usage interne uniquement, ne pas diffuser · CM Inspect","© 2026 Uranium Plant — solo uso interno, no distribuir · CM Inspect","© 2026 Uranium Plant — uso interno apenas, não distribuir · CM Inspect","© 2026 Uranium Plant — nur zur internen Verwendung, nicht weitergeben · CM Inspect","© 2026 Uranium Plant — solo uso interno, non distribuire · CM Inspect","© 2026 Uranium Plant — 仅限内部使用，禁止分发 · CM Inspect","© 2026 Uranium Plant — 社内使用のみ、配布禁止 · CM Inspect","© 2026 Uranium Plant — للاستخدام الداخلي فقط، يُمنع التوزيع · CM Inspect","© 2026 Uranium Plant — только для внутреннего использования, не для распространения · CM Inspect"],
    ["· Engineering Department","· Département d’ingénierie","· Departamento de Ingeniería","· Departamento de Engenharia","· Technikabteilung","· Reparto di ingegneria","· 工程部","· エンジニアリング部","· قسم الهندسة","· Инженерный отдел"],
    ["Drafts are stored on this device only — download the PDF before clearing your browser.","Les brouillons sont stockés uniquement sur cet appareil — téléchargez le PDF avant de vider votre navigateur.","Los borradores se guardan solo en este dispositivo: descargue el PDF antes de borrar los datos del navegador.","Os rascunhos ficam armazenados apenas neste dispositivo — baixe o PDF antes de limpar o navegador.","Entwürfe werden nur auf diesem Gerät gespeichert — laden Sie das PDF herunter, bevor Sie den Browser leeren.","Le bozze sono salvate solo su questo dispositivo — scarica il PDF prima di cancellare i dati del browser.","草稿仅保存在此设备上——清除浏览器数据前请先下载 PDF。","下書きはこの端末にのみ保存されます。ブラウザのデータを消去する前にPDFをダウンロードしてください。","تُخزَّن المسودات على هذا الجهاز فقط — نزّل ملف PDF قبل مسح بيانات المتصفح.","Черновики хранятся только на этом устройстве — скачайте PDF перед очисткой браузера."],

    /* ---- Disciplines (categories) ---- */
    ["Static Equipment","Équipements statiques","Equipos estáticos","Equipamentos estáticos","Statische Anlagen","Apparecchiature statiche","静设备","静止機器","المعدات الثابتة","Статическое оборудование"],
    ["Structures, tanks, piping, pressure vessels & heat exchangers, PSVs, sulphur furnace & boiler, converter & acid towers, dust collectors and valves.","Structures, réservoirs, tuyauteries, appareils à pression et échangeurs, soupapes de sécurité (PSV), four à soufre et chaudière, convertisseur et tours d’acide, dépoussiéreurs et vannes.","Estructuras, tanques, tuberías, recipientes a presión e intercambiadores de calor, PSV, horno de azufre y caldera, convertidor y torres de ácido, colectores de polvo y válvulas.","Estruturas, tanques, tubulações, vasos de pressão e trocadores de calor, PSVs, forno de enxofre e caldeira, conversor e torres de ácido, coletores de pó e válvulas.","Tragwerke, Tanks, Rohrleitungen, Druckbehälter und Wärmetauscher, Sicherheitsventile (PSV), Schwefelofen und Kessel, Konverter und Säuretürme, Staubabscheider und Armaturen.","Strutture, serbatoi, tubazioni, recipienti in pressione e scambiatori di calore, PSV, forno di zolfo e caldaia, convertitore e torri dell’acido, captatori di polveri e valvole.","结构、储罐、管道、压力容器和换热器、安全阀（PSV）、硫磺炉和锅炉、转化器和酸塔、除尘器及阀门。","構造物、タンク、配管、圧力容器・熱交換器、PSV、硫黄炉・ボイラー、転化器・酸塔、集じん機、バルブ。","الهياكل والخزانات والأنابيب وأوعية الضغط ومبادلات الحرارة وصمامات الأمان (PSV) وفرن الكبريت والمرجل والمحوّل وأبراج الحمض ومجمّعات الغبار والصمامات.","Конструкции, резервуары, трубопроводы, сосуды под давлением и теплообменники, ППК (PSV), серная печь и котёл, конвертер и кислотные башни, пылеуловители и арматура."],
    ["Rotating Equipment","Équipements tournants","Equipos rotativos","Equipamentos rotativos","Rotierende Anlagen","Apparecchiature rotanti","转动设备","回転機器","المعدات الدوّارة","Вращающееся оборудование"],
    ["Motors, pumps, conveyors, gearboxes, mills, agitators, filters, the calciner kiln and cooling towers.","Moteurs, pompes, convoyeurs, réducteurs, broyeurs, agitateurs, filtres, four de calcination et tours de refroidissement.","Motores, bombas, transportadores, reductores, molinos, agitadores, filtros, el horno calcinador y torres de enfriamiento.","Motores, bombas, transportadores, redutores, moinhos, agitadores, filtros, o forno calcinador e torres de resfriamento.","Motoren, Pumpen, Förderbänder, Getriebe, Mühlen, Rührwerke, Filter, der Kalzinierofen und Kühltürme.","Motori, pompe, nastri trasportatori, riduttori, mulini, agitatori, filtri, il forno di calcinazione e le torri di raffreddamento.","电机、泵、输送机、减速机、磨机、搅拌器、过滤器、煅烧窑和冷却塔。","モーター、ポンプ、コンベヤ、減速機、ミル、攪拌機、フィルター、焼成キルン、冷却塔。","المحركات والمضخات والسيور الناقلة وصناديق التروس والمطاحن والمحرّكات الدوّارة والمرشحات وفرن التكليس وأبراج التبريد.","Электродвигатели, насосы, конвейеры, редукторы, мельницы, мешалки, фильтры, печь кальцинации и градирни."],
    ["Lubrication","Lubrification","Lubricación","Lubrificação","Schmierung","Lubrificazione","润滑","潤滑","التزييت","Смазка"],
    ["Greasing and motor re-greasing routes, grease pots, auto-greasing, oil sampling and oil change procedures to ICML 55.","Tournées de graissage et de regraissage des moteurs, pots de graisse, graissage automatique, prélèvement d’huile et procédures de vidange selon ICML 55.","Rutas de engrase y reengrase de motores, copas de grasa, engrase automático, muestreo de aceite y procedimientos de cambio de aceite según ICML 55.","Rotas de lubrificação e relubrificação de motores, copos de graxa, lubrificação automática, amostragem de óleo e procedimentos de troca de óleo conforme ICML 55.","Schmierrouten und Motornachschmierung, Fettbehälter, automatische Schmierung, Ölprobenahme und Ölwechselverfahren nach ICML 55.","Giri di ingrassaggio e reingrassaggio dei motori, vasi del grasso, ingrassaggio automatico, campionamento dell’olio e procedure di cambio olio secondo ICML 55.","按 ICML 55 执行的加脂和电机补脂路线、油脂罐、自动加脂、油样采集和换油程序。","ICML 55に基づくグリース給脂・モーター再給脂ルート、グリースポット、自動給脂、オイルサンプリング、オイル交換手順。","مسارات التشحيم وإعادة تشحيم المحركات وأوعية الشحم والتشحيم الآلي وأخذ عينات الزيت وإجراءات تغيير الزيت وفق ICML 55.","Маршруты смазки и досмазки двигателей, маслёнки, автоматическая смазка, отбор проб масла и замена масла по ICML 55."],
    ["Electrical & Instrumentation","Électricité et instrumentation","Electricidad e instrumentación","Elétrica e instrumentação","Elektro- und Leittechnik","Elettrico e strumentazione","电气与仪表","電気・計装","الكهرباء والأجهزة","Электрика и КИПиА"],
    ["Instrument calibration & loop checks (transmitters, switches, analysers, flowmeters, belt scales), transformers, switchgear / MCC / VSD, UPS, gas detection and SIS proof testing.","Étalonnage des instruments et contrôle des boucles (transmetteurs, contacteurs, analyseurs, débitmètres, peseuses à bande), transformateurs, appareillage / MCC / variateurs, onduleurs, détection de gaz et essais de validation SIS.","Calibración de instrumentos y pruebas de lazo (transmisores, interruptores, analizadores, caudalímetros, básculas de banda), transformadores, tableros / CCM / variadores, UPS, detección de gases y pruebas de SIS.","Calibração de instrumentos e testes de malha (transmissores, chaves, analisadores, medidores de vazão, balanças de correia), transformadores, painéis / CCM / inversores, UPS, detecção de gás e testes de SIS.","Kalibrierung von Messgeräten und Schleifenprüfungen (Messumformer, Schalter, Analysatoren, Durchflussmesser, Bandwaagen), Transformatoren, Schaltanlagen / MCC / Frequenzumrichter, USV, Gasdetektion und SIS-Funktionsprüfung.","Calibrazione strumenti e verifiche di loop (trasmettitori, interruttori, analizzatori, misuratori di portata, pesatrici a nastro), trasformatori, quadri / MCC / inverter, UPS, rilevazione gas e prove di SIS.","仪表校准与回路检查（变送器、开关、分析仪、流量计、皮带秤）、变压器、开关柜 / MCC / 变频器、UPS、气体检测及 SIS 验证测试。","計器校正・ループチェック（発信器、スイッチ、分析計、流量計、ベルトスケール）、変圧器、開閉装置／MCC／VSD、UPS、ガス検知、SIS機能試験。","معايرة الأجهزة وفحص الحلقات (المرسلات والمفاتيح والمحللات وعدّادات التدفق وموازين السيور) والمحولات ولوحات التوزيع / MCC / المتحكمات في السرعة وUPS وكشف الغاز واختبار أنظمة السلامة SIS.","Калибровка приборов и проверка контуров (преобразователи, реле, анализаторы, расходомеры, ленточные весы), трансформаторы, РУ / MCC / частотные приводы, ИБП, газоанализ и проверка SIS."],
    ["Area Inspection Routes","Tournées d’inspection par zone","Rutas de inspección por área","Rotas de inspeção por área","Inspektionsrouten nach Bereich","Giri di ispezione per area","区域巡检路线","エリア巡回点検ルート","مسارات الفحص حسب المنطقة","Маршруты осмотра по участкам"],
    ["Trade routes for every plant area — mechanical, electrical, instrumentation, boilermaker and process operator — matching the Pronto weekly / daily area PM tasks.","Tournées par métier pour chaque zone de l’usine — mécanique, électricité, instrumentation, chaudronnerie et opérateur de procédé — conformes aux tâches PM hebdomadaires / quotidiennes de zone dans Pronto.","Rutas por oficio para cada área de la planta — mecánica, eléctrica, instrumentación, calderería y operador de proceso — alineadas con las tareas PM semanales / diarias de área en Pronto.","Rotas por especialidade para cada área da planta — mecânica, elétrica, instrumentação, caldeiraria e operador de processo — alinhadas às tarefas de PM semanais / diárias de área no Pronto.","Gewerkespezifische Routen für jeden Anlagenbereich — Mechanik, Elektrik, Leittechnik, Kesselbau und Anlagenfahrer — passend zu den wöchentlichen / täglichen Bereichs-PM-Aufgaben in Pronto.","Giri per mestiere per ogni area dell’impianto — meccanica, elettrica, strumentazione, carpenteria e operatore di processo — in linea con le attività PM settimanali / giornaliere di area in Pronto.","覆盖各工区的专业巡检路线——机械、电气、仪表、锅炉工和工艺操作员——与 Pronto 中每周 / 每日区域 PM 任务一致。","プラント各エリアの職種別ルート（機械、電気、計装、ボイラー工、プロセスオペレーター）。Prontoの週次／日次エリアPMタスクに対応。","مسارات حسب التخصص لكل منطقة في المصنع — ميكانيكا وكهرباء وأجهزة ولحام مراجل ومشغّل العمليات — تطابق مهام الصيانة الوقائية الأسبوعية / اليومية للمناطق في Pronto.","Маршруты по специальностям для каждого участка — механика, электрика, КИПиА, котельщики и операторы процесса — в соответствии с еженедельными / ежедневными задачами ППР в Pronto."],
    ["Safety & Statutory Systems","Systèmes de sécurité et réglementaires","Sistemas de seguridad y reglamentarios","Sistemas de segurança e regulamentares","Sicherheits- und gesetzlich vorgeschriebene Systeme","Sistemi di sicurezza e obbligatori","安全与法定系统","安全・法定設備","أنظمة السلامة والأنظمة النظامية","Системы безопасности и обязательные системы"],
    ["Overhead cranes and lifting equipment, safety showers and eyewash stations, and fire protection systems.","Ponts roulants et équipements de levage, douches de sécurité et lave-yeux, et systèmes de protection incendie.","Puentes grúa y equipos de izaje, duchas de seguridad y lavaojos, y sistemas de protección contra incendios.","Pontes rolantes e equipamentos de içamento, chuveiros de segurança e lava-olhos, e sistemas de proteção contra incêndio.","Brückenkrane und Hebezeuge, Notduschen und Augenspülstationen sowie Brandschutzsysteme.","Gru a ponte e apparecchi di sollevamento, docce di sicurezza e lavaocchi, e sistemi antincendio.","桥式起重机和起重设备、安全淋浴和洗眼器以及消防系统。","天井クレーン・吊上げ機器、非常用シャワー・洗眼器、消火設備。","الرافعات الجسرية ومعدات الرفع ودشّات الطوارئ ومحطات غسل العيون وأنظمة الحماية من الحريق.","Мостовые краны и грузоподъёмное оборудование, аварийные души и фонтанчики для промывки глаз, системы пожарной защиты."],
    ["Gen Set","Groupe électrogène","Grupo electrógeno","Grupo gerador","Generatoraggregat","Gruppo elettrogeno","发电机组","発電機","مجموعة المولّد","Генераторная установка"],
    ["Hyundai HiMSEN 9H21/32 power plant gensets (001–006) — full site PM package from shift rounds to 24,000 h overhaul — plus turbocharger fire-risk and standby diesel gen set checks.","Groupes électrogènes de la centrale Hyundai HiMSEN 9H21/32 (001–006) — programme PM complet du site, des rondes de poste à la révision de 24 000 h — plus contrôles du risque d’incendie des turbocompresseurs et des groupes diesel de secours.","Grupos electrógenos de la planta Hyundai HiMSEN 9H21/32 (001–006) — paquete PM completo del sitio, desde rondas de turno hasta overhaul de 24 000 h — más verificaciones de riesgo de incendio del turbocompresor y de grupos diésel de respaldo.","Grupos geradores da usina Hyundai HiMSEN 9H21/32 (001–006) — pacote completo de PM, de rondas de turno à revisão geral de 24.000 h — mais verificações de risco de incêndio do turbocompressor e de grupos diesel de emergência.","Generatoraggregate des Hyundai-HiMSEN-9H21/32-Kraftwerks (001–006) — vollständiges Wartungspaket von Schichtrundgängen bis zur 24.000-h-Revision — plus Turbolader-Brandrisikoprüfungen und Notstrom-Dieselaggregate.","Gruppi elettrogeni della centrale Hyundai HiMSEN 9H21/32 (001–006) — pacchetto PM completo, dai giri di turno alla revisione da 24.000 h — più controlli del rischio incendio dei turbocompressori e dei gruppi diesel di emergenza.","现代 HiMSEN 9H21/32 电站发电机组（001–006）——从班次巡检到 24,000 小时大修的完整现场 PM 包——以及涡轮增压器火灾风险和备用柴油发电机组检查。","現代 HiMSEN 9H21/32 発電設備の発電機（001–006）— 当直巡視から24,000時間オーバーホールまでの現場PM一式 — ならびにターボチャージャー火災リスクと非常用ディーゼル発電機の点検。","مولّدات محطة Hyundai HiMSEN 9H21/32 (001–006) — حزمة صيانة وقائية كاملة من جولات الورديات حتى الصيانة الشاملة بعد 24,000 ساعة — إضافة إلى فحوص خطر حريق الشاحن التوربيني ومولّدات الديزل الاحتياطية.","Генераторы электростанции Hyundai HiMSEN 9H21/32 (001–006) — полный пакет ТО от обходов смены до капремонта 24 000 ч — а также проверки пожарного риска турбокомпрессоров и резервных дизель-генераторов."],
    ["Mobile Crusher","Concasseur mobile","Trituradora móvil","Britador móvel","Mobiler Brecher","Frantoio mobile","移动破碎机","移動式破砕機","الكسّارة المتنقلة","Мобильная дробилка"],
    ["Mobile Crushing Plant MCR001 PM routes R01–R17 — jaw, cone, screen, conveyors CV01–CV07, electrical container and plant generator.","Installation de concassage mobile MCR001, tournées PM R01–R17 — mâchoires, cône, crible, convoyeurs CV01–CV07, conteneur électrique et groupe électrogène de l’installation.","Planta de trituración móvil MCR001, rutas PM R01–R17 — mandíbulas, cono, criba, transportadores CV01–CV07, contenedor eléctrico y generador de la planta.","Planta de britagem móvel MCR001, rotas de PM R01–R17 — mandíbula, cone, peneira, transportadores CV01–CV07, contêiner elétrico e gerador da planta.","Mobile Brechanlage MCR001, PM-Routen R01–R17 — Backenbrecher, Kegelbrecher, Sieb, Förderer CV01–CV07, Elektrocontainer und Anlagengenerator.","Impianto di frantumazione mobile MCR001, giri PM R01–R17 — mascelle, cono, vaglio, nastri CV01–CV07, container elettrico e generatore dell’impianto.","移动破碎站 MCR001 的 PM 路线 R01–R17——颚式破碎机、圆锥破碎机、筛机、输送机 CV01–CV07、电气集装箱和站内发电机。","移動式破砕プラント MCR001 のPMルート R01–R17 — ジョー、コーン、スクリーン、コンベヤ CV01–CV07、電気コンテナ、プラント発電機。","مسارات الصيانة الوقائية R01–R17 لمحطة التكسير المتنقلة MCR001 — الفكّ والمخروط والغربال والسيور CV01–CV07 وحاوية الكهرباء ومولّد المحطة.","Маршруты ТО R01–R17 мобильной дробильной установки MCR001 — щековая и конусная дробилки, грохот, конвейеры CV01–CV07, электрический контейнер и генератор установки."],
    ["Heavy Mobile Equipment","Engins mobiles lourds","Equipos móviles pesados","Equipamentos móveis pesados","Schwere mobile Geräte","Mezzi mobili pesanti","重型移动设备","大型移動機械","المعدات المتحركة الثقيلة","Тяжёлая мобильная техника"],
    ["Surface and underground mining fleet — dozers, loaders, excavators, trucks, graders, compactors, drills, chargers, bolters, cranes and support equipment.","Flotte minière de surface et souterraine — bouteurs, chargeuses, pelles, camions, niveleuses, compacteurs, foreuses, chargeurs d’explosifs, boulonneuses, grues et équipements de soutien.","Flota minera de superficie y subterránea — topadoras, cargadores, excavadoras, camiones, motoniveladoras, compactadores, perforadoras, cargadores de explosivos, pernos de anclaje, grúas y equipos de apoyo.","Frota de mineração a céu aberto e subterrânea — tratores de esteira, carregadeiras, escavadeiras, caminhões, motoniveladoras, compactadores, perfuratrizes, carregadores de explosivos, parafusadeiras de teto, guindastes e equipamentos de apoio.","Tagebau- und Untertageflotte — Planierraupen, Lader, Bagger, Muldenkipper, Grader, Verdichter, Bohrgeräte, Ladefahrzeuge, Ankerbohrwagen, Krane und Hilfsgeräte.","Flotta mineraria di superficie e sotterranea — apripista, pale caricatrici, escavatori, camion, livellatrici, compattatori, perforatrici, caricatori di esplosivo, bullonatrici, gru e mezzi di supporto.","露天和井下采矿设备——推土机、装载机、挖掘机、卡车、平地机、压路机、钻机、装药车、锚杆台车、起重机和辅助设备。","露天・坑内採掘車両 — ブルドーザー、ローダー、ショベル、トラック、グレーダー、コンパクター、ドリル、装薬車、ボルター、クレーン、支援機器。","أسطول التعدين السطحي والجوفي — الجرّافات والمحمّلات والحفّارات والشاحنات والممهّدات والمدكّات ومعدات الحفر والتفجير وتثبيت الصخور والرافعات والمعدات المساندة.","Парк техники для открытых и подземных горных работ — бульдозеры, погрузчики, экскаваторы, самосвалы, грейдеры, катки, буровые установки, зарядные машины, анкероустановщики, краны и вспомогательная техника."],
    ["Prestart LV & HME","Prédémarrage VL et engins lourds","Preoperacional LV y equipos pesados","Pré-partida LV e equipamentos pesados","Vorstartkontrolle Pkw/leichte Fahrzeuge und schwere Geräte","Prestart LV e mezzi pesanti","轻型车辆与重型设备班前检查","軽車両・大型機械の始業前点検","الفحص قبل التشغيل للمركبات الخفيفة والمعدات الثقيلة","Предсменный осмотр лёгких ТС и тяжёлой техники"],
    ["Operator go / no-go prestart checks every shift — light vehicles, buses and every heavy mobile equipment type. Any NOT OK on a CRITICAL item means do not operate.","Contrôles de prédémarrage « go / no-go » par l’opérateur à chaque poste — véhicules légers, bus et tous types d’engins lourds. Tout NON OK sur un point CRITIQUE signifie : ne pas utiliser.","Verificaciones preoperacionales «apto / no apto» del operador en cada turno — vehículos livianos, buses y todo tipo de equipo móvil pesado. Cualquier NO OK en un punto CRÍTICO significa no operar.","Verificações de pré-partida «apto / não apto» pelo operador a cada turno — veículos leves, ônibus e todos os tipos de equipamentos móveis pesados. Qualquer NÃO OK em item CRÍTICO significa não operar.","Vorstartkontrollen (Freigabe / Sperre) durch den Bediener zu jeder Schicht — Pkw, Busse und alle Arten schwerer Geräte. Jedes NICHT i. O. bei einem KRITISCHEN Punkt bedeutet: nicht betreiben.","Controlli prestart «go / no-go» dell’operatore a ogni turno — veicoli leggeri, autobus e ogni tipo di mezzo pesante. Qualsiasi NON OK su un punto CRITICO significa non utilizzare.","操作员每班的“可运行 / 禁止运行”班前检查——轻型车辆、客车及各类重型移动设备。关键项出现“不合格”即禁止运行。","オペレーターが毎シフト行う「運転可／不可」始業前点検 — 軽車両、バス、各種大型移動機械。重要項目がNGの場合は運転禁止です。","فحوصات «صالح / غير صالح» قبل التشغيل يجريها المشغّل كل وردية — المركبات الخفيفة والحافلات وجميع أنواع المعدات المتحركة الثقيلة. أي بند «غير مقبول» في بند حرج يعني عدم التشغيل.","Предсменные проверки «годен / не годен» оператором каждую смену — лёгкие ТС, автобусы и все типы тяжёлой техники. Любое «НЕ ОК» по КРИТИЧЕСКОМУ пункту означает запрет эксплуатации."],

    /* ---- Category page ---- */
    ["All disciplines","Toutes les disciplines","Todas las disciplinas","Todas as disciplinas","Alle Fachbereiche","Tutte le discipline","所有专业","すべての分野","كل التخصصات","Все дисциплины"],
    ["Category","Catégorie","Categoría","Categoria","Kategorie","Categoria","类别","カテゴリ","الفئة","Категория"],
    ["Filter this list…","Filtrer cette liste…","Filtrar esta lista…","Filtrar esta lista…","Liste filtern…","Filtra questo elenco…","筛选此列表…","このリストを絞り込む…","تصفية هذه القائمة…","Фильтр списка…"],
    ["Filter checklists","Filtrer les listes","Filtrar listas","Filtrar listas","Checklisten filtern","Filtra checklist","筛选检查表","チェックリストを絞り込む","تصفية القوائم","Фильтр чек-листов"],
    ["No checklist matches that search. Try the equipment type (for example “pump”, “conveyor”, “truck”) or browse a discipline below after clearing the search.","Aucune liste ne correspond à cette recherche. Essayez le type d’équipement (par exemple « pompe », « convoyeur », « camion ») ou parcourez une discipline après avoir effacé la recherche.","Ninguna lista coincide con la búsqueda. Pruebe con el tipo de equipo (por ejemplo «bomba», «transportador», «camión») o explore una disciplina después de borrar la búsqueda.","Nenhuma lista corresponde à pesquisa. Tente o tipo de equipamento (por exemplo «bomba», «transportador», «caminhão») ou explore uma disciplina após limpar a pesquisa.","Keine Checkliste entspricht der Suche. Versuchen Sie den Anlagentyp (z. B. „Pumpe“, „Förderband“, „Lkw“) oder wählen Sie nach dem Löschen der Suche einen Fachbereich.","Nessuna checklist corrisponde alla ricerca. Prova con il tipo di apparecchiatura (ad esempio «pompa», «nastro», «camion») oppure sfoglia una disciplina dopo aver cancellato la ricerca.","没有匹配的检查表。请尝试设备类型（例如“pump”“conveyor”“truck”），或清除搜索后浏览下方的专业。","該当するチェックリストがありません。設備の種類（例：「pump」「conveyor」「truck」）で試すか、検索をクリアして分野から探してください。","لا توجد قائمة تطابق البحث. جرّب نوع المعدة (مثل «pump» أو «conveyor» أو «truck») أو تصفّح أحد التخصصات بعد مسح البحث.","Ничего не найдено. Попробуйте указать тип оборудования (например, «pump», «conveyor», «truck») или выберите дисциплину после очистки поиска."],
    ["No checklist in this discipline matches the filter.","Aucune liste de cette discipline ne correspond au filtre.","Ninguna lista de esta disciplina coincide con el filtro.","Nenhuma lista desta disciplina corresponde ao filtro.","Keine Checkliste dieses Fachbereichs entspricht dem Filter.","Nessuna checklist di questa disciplina corrisponde al filtro.","此专业中没有符合筛选条件的检查表。","このフィルターに一致するチェックリストはありません。","لا توجد قائمة في هذا التخصص تطابق التصفية.","В этой дисциплине нет чек-листов, подходящих под фильтр."],

    /* ---- Form header ---- */
    ["Back","Retour","Volver","Voltar","Zurück","Indietro","返回","戻る","رجوع","Назад"],
    ["Condition Monitoring","Surveillance de l’état","Monitoreo de condición","Monitoramento de condição","Zustandsüberwachung","Monitoraggio delle condizioni","状态监测","状態監視","مراقبة الحالة","Мониторинг состояния"],
    ["Set tag #","Définir le repère","Definir tag","Definir tag","Kennzeichen setzen","Imposta tag","设置位号","タグを設定","حدّد رمز المعدة","Задать тег"],
    ["Health —","Santé —","Salud —","Saúde —","Zustand —","Salute —","健康度 —","健全度 —","الحالة —","Состояние —"],
    ["RUL —","RUL —","RUL —","RUL —","RUL —","RUL —","RUL —","RUL —","RUL —","RUL —"],
    ["Stable","Stable","Estable","Estável","Stabil","Stabile","稳定","安定","مستقر","Стабильно"],
    ["Date","Date","Fecha","Data","Datum","Data","日期","日付","التاريخ","Дата"],
    ["WO #","N° OT","N.º OT","N.º OS","AA-Nr.","N. OdL","工单号","作業指示番号","رقم أمر العمل","№ наряда"],
    ["Work order #","N° d’ordre de travail","N.º de orden de trabajo","N.º da ordem de serviço","Arbeitsauftragsnummer","N. ordine di lavoro","工单号","作業指示番号","رقم أمر العمل","Номер наряда-заказа"],
    ["Scan QR code","Scanner le code QR","Escanear código QR","Ler QR code","QR-Code scannen","Scansiona il QR code","扫描二维码","QRコードをスキャン","مسح رمز QR","Сканировать QR-код"],
    ["Check by","Contrôlé par","Verificado por","Verificado por","Geprüft von","Controllato da","检查人","点検者","فحص بواسطة","Проверил"],
    ["Review by","Revu par","Revisado por","Revisado por","Geprüft/freigegeben von","Rivisto da","审核人","確認者","مراجعة بواسطة","Рассмотрел"],
    ["Name","Nom","Nombre","Nome","Name","Nome","姓名","氏名","الاسم","Имя"],
    ["Equipment Tag #","Repère de l’équipement","Tag del equipo","Tag do equipamento","Anlagenkennzeichen","Tag apparecchiatura","设备位号","設備タグ番号","رمز المعدة","Тег оборудования"],
    ["Equipment tag","Repère de l’équipement","Tag del equipo","Tag do equipamento","Anlagenkennzeichen","Tag apparecchiatura","设备位号","設備タグ","رمز المعدة","Тег оборудования"],
    ["Inspection Method","Méthode d’inspection","Método de inspección","Método de inspeção","Inspektionsmethode","Metodo di ispezione","检查方法","点検方法","طريقة الفحص","Метод осмотра"],
    ["Visual","Visuel","Visual","Visual","Sichtprüfung","Visivo","目视","目視","بصري","Визуальный"],
    ["Vibration","Vibration","Vibración","Vibração","Schwingung","Vibrazioni","振动","振動","الاهتزاز","Вибрация"],
    ["Thermography","Thermographie","Termografía","Termografia","Thermografie","Termografia","热成像","サーモグラフィ","التصوير الحراري","Термография"],
    ["Ultrasound / UT","Ultrasons / UT","Ultrasonido / UT","Ultrassom / UT","Ultraschall / UT","Ultrasuoni / UT","超声 / UT","超音波 / UT","الموجات فوق الصوتية / UT","Ультразвук / УЗК"],
    ["Oil sampling","Prélèvement d’huile","Muestreo de aceite","Amostragem de óleo","Ölprobenahme","Campionamento olio","油样采集","オイルサンプリング","أخذ عينات الزيت","Отбор проб масла"],
    ["Inspection conditions & traceability","Conditions d’inspection et traçabilité","Condiciones de inspección y trazabilidad","Condições da inspeção e rastreabilidade","Inspektionsbedingungen und Rückverfolgbarkeit","Condizioni di ispezione e tracciabilità","检查条件与可追溯性","点検条件とトレーサビリティ","ظروف الفحص وإمكانية التتبّع","Условия осмотра и прослеживаемость"],
    ["Operating condition","Condition de fonctionnement","Condición de operación","Condição de operação","Betriebszustand","Condizione di esercizio","运行状态","運転状態","حالة التشغيل","Режим работы"],
    ["— select —","— sélectionner —","— seleccionar —","— selecionar —","— auswählen —","— seleziona —","— 请选择 —","— 選択 —","— اختر —","— выберите —"],
    ["Running — normal load","En marche — charge normale","En marcha — carga normal","Em operação — carga normal","Läuft — Normallast","In marcia — carico normale","运行中 — 正常负荷","運転中 — 通常負荷","قيد التشغيل — حمل عادي","Работает — нормальная нагрузка"],
    ["Running — reduced load","En marche — charge réduite","En marcha — carga reducida","Em operação — carga reduzida","Läuft — Teillast","In marcia — carico ridotto","运行中 — 低负荷","運転中 — 低負荷","قيد التشغيل — حمل مخفّض","Работает — пониженная нагрузка"],
    ["Standby / idle","En attente / au ralenti","En espera / inactivo","Em espera / ocioso","Bereitschaft / Leerlauf","In standby / inattivo","备用 / 空闲","待機／アイドル","احتياطي / خامل","Резерв / простой"],
    ["Stopped — isolated","À l’arrêt — consigné","Detenido — aislado","Parado — isolado","Gestoppt — freigeschaltet","Fermo — isolato","停机 — 已隔离","停止 — 隔離済み","متوقف — معزول","Остановлен — изолирован"],
    ["Stopped — not isolated","À l’arrêt — non consigné","Detenido — no aislado","Parado — não isolado","Gestoppt — nicht freigeschaltet","Fermo — non isolato","停机 — 未隔离","停止 — 未隔離","متوقف — غير معزول","Остановлен — не изолирован"],
    ["Load / speed at inspection","Charge / vitesse lors de l’inspection","Carga / velocidad en la inspección","Carga / velocidade na inspeção","Last / Drehzahl bei der Inspektion","Carico / velocità durante l’ispezione","检查时的负荷 / 转速","点検時の負荷／回転数","الحمل / السرعة وقت الفحص","Нагрузка / скорость при осмотре"],
    ["Inspector qualification","Qualification de l’inspecteur","Calificación del inspector","Qualificação do inspetor","Qualifikation des Prüfers","Qualifica dell’ispettore","检查人资质","点検者の資格","مؤهل المفتش","Квалификация инспектора"],
    ["Test instrument & serial no.","Instrument de mesure et n° de série","Instrumento de prueba y n.º de serie","Instrumento de teste e n.º de série","Prüfgerät und Seriennummer","Strumento di prova e n. di serie","检测仪器及序列号","試験機器とシリアル番号","جهاز الاختبار والرقم التسلسلي","Прибор и серийный номер"],
    ["Instrument calibration due","Échéance d’étalonnage de l’instrument","Vencimiento de calibración del instrumento","Vencimento da calibração do instrumento","Kalibrierung des Geräts fällig","Scadenza taratura strumento","仪器校准到期日","計器の校正期限","موعد معايرة الجهاز","Срок поверки прибора"],
    ["Your name, qualification and instrument are remembered on this device for the next inspection.","Votre nom, votre qualification et votre instrument sont mémorisés sur cet appareil pour la prochaine inspection.","Su nombre, calificación e instrumento se recuerdan en este dispositivo para la próxima inspección.","Seu nome, qualificação e instrumento ficam salvos neste dispositivo para a próxima inspeção.","Name, Qualifikation und Prüfgerät werden auf diesem Gerät für die nächste Inspektion gespeichert.","Nome, qualifica e strumento vengono memorizzati su questo dispositivo per la prossima ispezione.","您的姓名、资质和仪器将保存在此设备上，供下次检查使用。","氏名、資格、使用機器はこの端末に保存され、次回の点検で再利用されます。","يُحفظ اسمك ومؤهلك وجهازك على هذا الجهاز للفحص القادم.","Ваше имя, квалификация и прибор запоминаются на этом устройстве для следующего осмотра."],
    ["Drive / Coupling Type","Type d’entraînement / d’accouplement","Tipo de accionamiento / acople","Tipo de acionamento / acoplamento","Antriebs- / Kupplungsart","Tipo di trasmissione / giunto","驱动 / 联轴器类型","駆動／カップリング形式","نوع الدفع / الوصلة","Тип привода / муфты"],
    ["Select drive/coupling type…","Sélectionner le type d’entraînement/accouplement…","Seleccione el tipo de accionamiento/acople…","Selecione o tipo de acionamento/acoplamento…","Antriebs-/Kupplungsart wählen…","Seleziona il tipo di trasmissione/giunto…","选择驱动 / 联轴器类型…","駆動／カップリング形式を選択…","اختر نوع الدفع/الوصلة…","Выберите тип привода/муфты…"],

    /* ---- Check rows ---- */
    ["OK","OK","OK","OK","i. O.","OK","合格","OK","مقبول","ОК"],
    ["NOT OK","NON OK","NO OK","NÃO OK","NICHT i. O.","NON OK","不合格","NG","غير مقبول","НЕ ОК"],
    ["N/A","S/O","N/A","N/A","n. z.","N/D","不适用","対象外","غير منطبق","Н/П"],
    ["Findings / Measured Value","Constats / Valeur mesurée","Hallazgos / Valor medido","Constatações / Valor medido","Befund / Messwert","Rilievi / Valore misurato","发现 / 测量值","所見／測定値","الملاحظات / القيمة المقاسة","Замечания / измеренное значение"],
    ["Enter finding or measured value","Saisir le constat ou la valeur mesurée","Ingrese el hallazgo o el valor medido","Informe a constatação ou o valor medido","Befund oder Messwert eingeben","Inserisci il rilievo o il valore misurato","输入发现或测量值","所見または測定値を入力","أدخل الملاحظة أو القيمة المقاسة","Введите замечание или значение"],
    ["Corrective Action / WR No.","Action corrective / N° DT","Acción correctiva / N.º SOT","Ação corretiva / N.º SS","Korrekturmaßnahme / AA-Nr.","Azione correttiva / N. RdL","纠正措施 / 工作申请号","是正措置／作業依頼番号","الإجراء التصحيحي / رقم طلب العمل","Корректирующее действие / № заявки"],
    ["Required if NOT OK","Obligatoire si NON OK","Obligatorio si es NO OK","Obrigatório se NÃO OK","Pflicht bei NICHT i. O.","Obbligatorio se NON OK","不合格时必填","NGの場合は必須","مطلوب عند «غير مقبول»","Обязательно при «НЕ ОК»"],
    ["Priority","Priorité","Prioridad","Prioridade","Priorität","Priorità","优先级","優先度","الأولوية","Приоритет"],
    ["P1 · Immediate","P1 · Immédiat","P1 · Inmediato","P1 · Imediato","P1 · Sofort","P1 · Immediato","P1 · 立即","P1 · 即時","P1 · فوري","P1 · Немедленно"],
    ["P2 · ≤ 7 days","P2 · ≤ 7 jours","P2 · ≤ 7 días","P2 · ≤ 7 dias","P2 · ≤ 7 Tage","P2 · ≤ 7 giorni","P2 · ≤ 7 天","P2 · 7日以内","P2 · ≤ 7 أيام","P2 · ≤ 7 дней"],
    ["P3 · ≤ 30 days","P3 · ≤ 30 jours","P3 · ≤ 30 días","P3 · ≤ 30 dias","P3 · ≤ 30 Tage","P3 · ≤ 30 giorni","P3 · ≤ 30 天","P3 · 30日以内","P3 · ≤ 30 يوماً","P3 · ≤ 30 дней"],
    ["P4 · Next shutdown","P4 · Prochain arrêt","P4 · Próxima parada","P4 · Próxima parada","P4 · Nächster Stillstand","P4 · Prossimo fermo","P4 · 下次停机","P4 · 次回停止時","P4 · الإيقاف القادم","P4 · Ближайшая остановка"],
    ["Observations / Comments","Observations / Commentaires","Observaciones / Comentarios","Observações / Comentários","Beobachtungen / Kommentare","Osservazioni / Commenti","观察 / 备注","観察事項／コメント","ملاحظات / تعليقات","Наблюдения / комментарии"],
    ["Note any abnormal readings, wear, leaks, or actions taken…","Notez toute mesure anormale, usure, fuite ou action menée…","Anote lecturas anormales, desgaste, fugas o acciones realizadas…","Anote leituras anormais, desgaste, vazamentos ou ações realizadas…","Auffällige Messwerte, Verschleiß, Leckagen oder getroffene Maßnahmen notieren…","Annota letture anomale, usura, perdite o azioni eseguite…","记录任何异常读数、磨损、泄漏或已采取的措施…","異常な測定値、摩耗、漏れ、実施した措置を記入…","دوّن أي قراءات غير طبيعية أو تآكل أو تسرّبات أو إجراءات متخذة…","Укажите аномальные показания, износ, утечки или принятые меры…"],
    ["Photos","Photos","Fotos","Fotos","Fotos","Foto","照片","写真","الصور","Фото"],
    ["Add","Ajouter","Agregar","Adicionar","Hinzufügen","Aggiungi","添加","追加","إضافة","Добавить"],
    ["Inspection photo","Photo d’inspection","Foto de inspección","Foto da inspeção","Inspektionsfoto","Foto di ispezione","检查照片","点検写真","صورة الفحص","Фото осмотра"],
    ["Remove photo","Supprimer la photo","Quitar foto","Remover foto","Foto entfernen","Rimuovi foto","删除照片","写真を削除","إزالة الصورة","Удалить фото"],
    ["Current reading","Mesure actuelle","Lectura actual","Leitura atual","Aktueller Messwert","Lettura attuale","当前读数","今回の測定値","القراءة الحالية","Текущее показание"],
    ["Previous reading","Mesure précédente","Lectura anterior","Leitura anterior","Voriger Messwert","Lettura precedente","上次读数","前回の測定値","القراءة السابقة","Предыдущее показание"],
    ["Previous reading date","Date de la mesure précédente","Fecha de la lectura anterior","Data da leitura anterior","Datum des vorigen Messwerts","Data della lettura precedente","上次读数日期","前回の測定日","تاريخ القراءة السابقة","Дата предыдущего показания"],
    ["Min. allowable (mm)","Min. admissible (mm)","Mín. admisible (mm)","Mín. admissível (mm)","Min. zulässig (mm)","Min. ammissibile (mm)","最小允许值 (mm)","最小許容値 (mm)","الحد الأدنى المسموح (مم)","Мин. допустимое (мм)"],
    ["Enter current, previous, previous date and minimum allowable to calculate corrosion rate and remaining life.","Saisissez la mesure actuelle, la précédente, sa date et le minimum admissible pour calculer la vitesse de corrosion et la durée de vie restante.","Ingrese lectura actual, anterior, su fecha y el mínimo admisible para calcular la tasa de corrosión y la vida remanente.","Informe a leitura atual, a anterior, sua data e o mínimo admissível para calcular a taxa de corrosão e a vida remanescente.","Aktuellen und vorigen Messwert, dessen Datum und die zulässige Mindestdicke eingeben, um Korrosionsrate und Restlebensdauer zu berechnen.","Inserisci lettura attuale, precedente, la sua data e il minimo ammissibile per calcolare la velocità di corrosione e la vita residua.","输入当前读数、上次读数、上次日期和最小允许值，以计算腐蚀速率和剩余寿命。","今回・前回の測定値、前回の日付、最小許容値を入力すると、腐食速度と残存寿命が計算されます。","أدخل القراءة الحالية والسابقة وتاريخها والحد الأدنى المسموح لحساب معدل التآكل والعمر المتبقي.","Введите текущее и предыдущее показания, дату предыдущего и минимально допустимое значение для расчёта скорости коррозии и остаточного ресурса."],
    ["Previous reading date must be before the current inspection date.","La date de la mesure précédente doit être antérieure à la date de l’inspection actuelle.","La fecha de la lectura anterior debe ser anterior a la fecha de la inspección actual.","A data da leitura anterior deve ser anterior à data da inspeção atual.","Das Datum des vorigen Messwerts muss vor dem aktuellen Inspektionsdatum liegen.","La data della lettura precedente deve essere anteriore alla data dell’ispezione attuale.","上次读数日期必须早于本次检查日期。","前回の測定日は今回の点検日より前でなければなりません。","يجب أن يكون تاريخ القراءة السابقة قبل تاريخ الفحص الحالي.","Дата предыдущего показания должна быть раньше даты текущего осмотра."],
    ["No measurable thickness loss since last reading — corrosion rate ≈ 0 mm/yr.","Aucune perte d’épaisseur mesurable depuis la dernière mesure — vitesse de corrosion ≈ 0 mm/an.","Sin pérdida de espesor medible desde la última lectura — tasa de corrosión ≈ 0 mm/año.","Sem perda de espessura mensurável desde a última leitura — taxa de corrosão ≈ 0 mm/ano.","Kein messbarer Wanddickenverlust seit der letzten Messung — Korrosionsrate ≈ 0 mm/Jahr.","Nessuna perdita di spessore misurabile dall’ultima lettura — velocità di corrosione ≈ 0 mm/anno.","自上次读数以来无可测厚度损失——腐蚀速率 ≈ 0 mm/年。","前回測定以降、測定可能な肉厚減少なし — 腐食速度 ≈ 0 mm/年。","لا يوجد فقد قابل للقياس في السماكة منذ القراءة الأخيرة — معدل التآكل ≈ 0 مم/سنة.","Измеримой потери толщины с прошлого замера нет — скорость коррозии ≈ 0 мм/год."],

    /* ---- Status badges, progress, pills ---- */
    ["Pending","En attente","Pendiente","Pendente","Offen","In sospeso","待处理","未実施","قيد الانتظار","Ожидает"],
    ["Data","Données","Datos","Dados","Daten","Dati","数据","データ","بيانات","Данные"],
    ["Attention","Attention","Atención","Atenção","Achtung","Attenzione","注意","要注意","تنبيه","Внимание"],
    ["Good","Bon","Bueno","Bom","Gut","Buono","良好","良好","جيد","Хорошо"],
    ["Fair","Moyen","Regular","Regular","Befriedigend","Discreto","一般","可","مقبول نسبياً","Удовлетворительно"],
    ["Poor","Mauvais","Deficiente","Ruim","Mangelhaft","Scadente","较差","不良","ضعيف","Плохо"],
    ["Critical","Critique","Crítico","Crítico","Kritisch","Critico","严重","重大","حرج","Критично"],
    ["Unsafe","Dangereux","Inseguro","Inseguro","Unsicher","Non sicuro","不安全","危険","غير آمن","Опасно"],
    ["Check","Contrôle","Verificación","Verificação","Prüfung","Controllo","检查","確認","فحص","Проверка"],
    ["GO · fit to operate","GO · apte à l’exploitation","GO · apto para operar","GO · apto para operar","GO · betriebsbereit","GO · idoneo all’uso","GO · 可运行","GO · 運転可","GO · صالح للتشغيل","GO · годен к эксплуатации"],

    /* ---- Action bar, save, toasts ---- */
    ["Clear form","Effacer le formulaire","Borrar formulario","Limpar formulário","Formular leeren","Cancella modulo","清空表单","フォームをクリア","مسح النموذج","Очистить форму"],
    ["Save draft","Enregistrer le brouillon","Guardar borrador","Salvar rascunho","Entwurf speichern","Salva bozza","保存草稿","下書きを保存","حفظ المسودة","Сохранить черновик"],
    ["Print","Imprimer","Imprimir","Imprimir","Drucken","Stampa","打印","印刷","طباعة","Печать"],
    ["Download PDF","Télécharger le PDF","Descargar PDF","Baixar PDF","PDF herunterladen","Scarica PDF","下载 PDF","PDFをダウンロード","تنزيل PDF","Скачать PDF"],
    ["Building PDF…","Création du PDF…","Generando PDF…","Gerando PDF…","PDF wird erstellt…","Creazione PDF…","正在生成 PDF…","PDFを作成中…","جارٍ إنشاء PDF…","Создание PDF…"],
    ["Not saved yet","Pas encore enregistré","Aún sin guardar","Ainda não salvo","Noch nicht gespeichert","Non ancora salvato","尚未保存","未保存","لم يُحفظ بعد","Ещё не сохранено"],
    ["Unsaved changes…","Modifications non enregistrées…","Cambios sin guardar…","Alterações não salvas…","Nicht gespeicherte Änderungen…","Modifiche non salvate…","有未保存的更改…","未保存の変更があります…","تغييرات غير محفوظة…","Есть несохранённые изменения…"],
    ["Save unavailable in this browser","Enregistrement indisponible dans ce navigateur","Guardado no disponible en este navegador","Salvamento indisponível neste navegador","Speichern in diesem Browser nicht verfügbar","Salvataggio non disponibile in questo browser","此浏览器不支持保存","このブラウザでは保存できません","الحفظ غير متاح في هذا المتصفح","Сохранение недоступно в этом браузере"],
    ["Draft saved","Brouillon enregistré","Borrador guardado","Rascunho salvo","Entwurf gespeichert","Bozza salvata","草稿已保存","下書きを保存しました","تم حفظ المسودة","Черновик сохранён"],
    ["Restored your last draft","Votre dernier brouillon a été restauré","Se restauró su último borrador","Seu último rascunho foi restaurado","Ihr letzter Entwurf wurde wiederhergestellt","L’ultima bozza è stata ripristinata","已恢复您上次的草稿","前回の下書きを復元しました","تمت استعادة آخر مسودة لك","Последний черновик восстановлен"],
    ["Form cleared","Formulaire effacé","Formulario borrado","Formulário limpo","Formular geleert","Modulo cancellato","表单已清空","フォームをクリアしました","تم مسح النموذج","Форма очищена"],
    ["Could not read that photo","Impossible de lire cette photo","No se pudo leer esa foto","Não foi possível ler essa foto","Das Foto konnte nicht gelesen werden","Impossibile leggere la foto","无法读取该照片","この写真を読み込めませんでした","تعذّرت قراءة الصورة","Не удалось прочитать фото"],
    ["Clear all entries on this inspection form? This cannot be undone.","Effacer toutes les saisies de ce formulaire d’inspection ? Cette action est irréversible.","¿Borrar todas las entradas de este formulario de inspección? Esta acción no se puede deshacer.","Limpar todas as entradas deste formulário de inspeção? Esta ação não pode ser desfeita.","Alle Eingaben in diesem Inspektionsformular löschen? Dies kann nicht rückgängig gemacht werden.","Cancellare tutte le voci di questo modulo di ispezione? L’operazione non può essere annullata.","清除此检查表单中的所有内容？此操作无法撤销。","この点検フォームの入力をすべて消去しますか？ 元に戻せません。","هل تريد مسح جميع المدخلات في نموذج الفحص هذا؟ لا يمكن التراجع عن ذلك.","Удалить все записи в этой форме осмотра? Это действие нельзя отменить."],

    /* ---- QR scanner ---- */
    ["Scan work order QR code","Scanner le code QR de l’ordre de travail","Escanear código QR de la orden de trabajo","Ler QR code da ordem de serviço","QR-Code des Arbeitsauftrags scannen","Scansiona il QR code dell’ordine di lavoro","扫描工单二维码","作業指示のQRコードをスキャン","مسح رمز QR لأمر العمل","Сканировать QR-код наряда-заказа"],
    ["Point the camera at a QR code","Dirigez la caméra vers un code QR","Apunte la cámara a un código QR","Aponte a câmera para um QR code","Kamera auf einen QR-Code richten","Inquadra un QR code con la fotocamera","请将摄像头对准二维码","カメラをQRコードに向けてください","وجّه الكاميرا نحو رمز QR","Наведите камеру на QR-код"],
    ["QR scanner library failed to load — check your connection","Échec du chargement de la bibliothèque de scan QR — vérifiez votre connexion","No se pudo cargar la biblioteca del escáner QR — revise su conexión","Falha ao carregar a biblioteca de leitura de QR — verifique sua conexão","QR-Scanner-Bibliothek konnte nicht geladen werden — Verbindung prüfen","Impossibile caricare la libreria di scansione QR — controlla la connessione","二维码扫描库加载失败——请检查网络连接","QRスキャナーの読み込みに失敗しました。接続を確認してください","فشل تحميل مكتبة مسح QR — تحقق من اتصالك","Не удалось загрузить библиотеку сканера QR — проверьте соединение"],
    ["Camera access is not available in this browser","L’accès à la caméra n’est pas disponible dans ce navigateur","El acceso a la cámara no está disponible en este navegador","O acesso à câmera não está disponível neste navegador","Kamerazugriff ist in diesem Browser nicht verfügbar","L’accesso alla fotocamera non è disponibile in questo browser","此浏览器无法访问摄像头","このブラウザではカメラを利用できません","الوصول إلى الكاميرا غير متاح في هذا المتصفح","Доступ к камере в этом браузере недоступен"],
    ["Work order # captured from QR code","N° d’ordre de travail lu depuis le code QR","N.º de orden de trabajo leído del código QR","N.º da ordem de serviço lido do QR code","Arbeitsauftragsnummer aus QR-Code übernommen","N. ordine di lavoro acquisito dal QR code","已从二维码获取工单号","QRコードから作業指示番号を取得しました","تم التقاط رقم أمر العمل من رمز QR","Номер наряда-заказа считан из QR-кода"],

    /* ---- Print sign-off ---- */
    ["Inspection result & sign-off","Résultat de l’inspection et validation","Resultado de la inspección y firmas","Resultado da inspeção e assinaturas","Inspektionsergebnis und Freigabe","Esito dell’ispezione e firme","检查结果与签字","点検結果と署名","نتيجة الفحص والتوقيعات","Результат осмотра и подписи"],
    ["Checks recorded","Contrôles enregistrés","Controles registrados","Verificações registradas","Erfasste Prüfungen","Controlli registrati","已记录检查项","記録済み項目","البنود المسجّلة","Записано проверок"],
    ["Health score","Indice de santé","Índice de salud","Índice de saúde","Gesundheitsindex","Indice di salute","健康评分","健全度スコア","مؤشر الحالة","Оценка состояния"],
    ["Role","Rôle","Función","Função","Rolle","Ruolo","角色","役割","الدور","Роль"],
    ["Signature","Signature","Firma","Assinatura","Unterschrift","Firma","签名","署名","التوقيع","Подпись"],
    ["Inspected by","Inspecté par","Inspeccionado por","Inspecionado por","Geprüft durch","Ispezionato da","检查人","点検者","فُحص بواسطة","Осмотр выполнил"],
    ["Reviewed by","Revu par","Revisado por","Revisado por","Freigegeben durch","Rivisto da","审核人","確認者","روجع بواسطة","Проверил"],
    /* ---- Pre-issue review panel & PDF ---- */
    ["Pre-issue review","Revue avant émission","Revisión previa a la emisión","Revisão antes da emissão","Prüfung vor Ausgabe","Revisione prima dell’emissione","出具前复核","発行前レビュー","مراجعة ما قبل الإصدار","Проверка перед выпуском"],
    ["Go to","Aller à","Ir a","Ir para","Gehe zu","Vai a","前往","移動","انتقال","Перейти"],
    ["With critical points open, the PDF is issued as","Tant que des points critiques restent ouverts, le PDF est émis comme","Con puntos críticos abiertos, el PDF se emite como","Com pontos críticos em aberto, o PDF é emitido como","Solange kritische Punkte offen sind, wird das PDF ausgegeben als","Con punti critici aperti, il PDF viene emesso come","存在未解决的关键项时，PDF 将作为以下版本出具：","重要項目が未解決の場合、PDFは次のとおり発行されます：","عند بقاء بنود حرجة مفتوحة يُصدَر ملف PDF بصفة","Пока открыты критические пункты, PDF выпускается как"],
    ["DRAFT — NOT A VALID RECORD","BROUILLON — NON VALIDE COMME ENREGISTREMENT","BORRADOR — NO ES UN REGISTRO VÁLIDO","RASCUNHO — NÃO É UM REGISTRO VÁLIDO","ENTWURF — KEIN GÜLTIGER NACHWEIS","BOZZA — NON È UNA REGISTRAZIONE VALIDA","草稿 — 非有效记录","下書き — 有効な記録ではありません","مسودة — ليست سجلاً صالحاً","ЧЕРНОВИК — НЕ ЯВЛЯЕТСЯ ДЕЙСТВИТЕЛЬНОЙ ЗАПИСЬЮ"],
    ["Fix first","Corriger d’abord","Corregir primero","Corrigir primeiro","Zuerst beheben","Correggi prima","先修正","先に修正","صحّح أولاً","Сначала исправить"],
    ["Issue as DRAFT","Émettre comme BROUILLON","Emitir como BORRADOR","Emitir como RASCUNHO","Als ENTWURF ausgeben","Emetti come BOZZA","作为草稿出具","下書きとして発行","إصدار كمسودة","Выпустить как ЧЕРНОВИК"],
    ["Issue PDF","Émettre le PDF","Emitir PDF","Emitir PDF","PDF ausgeben","Emetti PDF","出具 PDF","PDFを発行","إصدار PDF","Выпустить PDF"],
    ["PDF downloaded","PDF téléchargé","PDF descargado","PDF baixado","PDF heruntergeladen","PDF scaricato","PDF 已下载","PDFをダウンロードしました","تم تنزيل PDF","PDF скачан"],
    ["PDF export failed — try again","Échec de l’export PDF — réessayez","Error al exportar el PDF — inténtelo de nuevo","Falha ao exportar o PDF — tente novamente","PDF-Export fehlgeschlagen — bitte erneut versuchen","Esportazione PDF non riuscita — riprova","PDF 导出失败——请重试","PDFの出力に失敗しました。もう一度お試しください","فشل تصدير PDF — حاول مرة أخرى","Не удалось создать PDF — повторите попытку"],
    ["Equipment tag missing — the report cannot be linked to a plant item.","Repère de l’équipement manquant — le rapport ne peut pas être rattaché à un équipement de l’usine.","Falta el tag del equipo — el informe no se puede vincular a un ítem de la planta.","Tag do equipamento ausente — o relatório não pode ser vinculado a um item da planta.","Anlagenkennzeichen fehlt — der Bericht kann keiner Anlage zugeordnet werden.","Tag apparecchiatura mancante — il report non può essere collegato a un elemento di impianto.","缺少设备位号——报告无法关联到工厂设备。","設備タグがありません。レポートをプラント設備に関連付けられません。","رمز المعدة مفقود — لا يمكن ربط التقرير بأحد عناصر المصنع.","Не указан тег оборудования — отчёт нельзя связать с объектом установки."],
    ["Inspector not named.","Inspecteur non renseigné.","No se indicó el inspector.","Inspetor não informado.","Prüfer nicht angegeben.","Ispettore non indicato.","未填写检查人。","点検者が未入力です。","لم يُذكر اسم المفتش.","Инспектор не указан."],
    ["Inspection date missing.","Date d’inspection manquante.","Falta la fecha de inspección.","Data da inspeção ausente.","Inspektionsdatum fehlt.","Data di ispezione mancante.","缺少检查日期。","点検日がありません。","تاريخ الفحص مفقود.","Не указана дата осмотра."],
    ["Work order missing — the report cannot be filed against the Pronto WO.","Ordre de travail manquant — le rapport ne peut pas être classé sous l’OT Pronto.","Falta la orden de trabajo — el informe no se puede archivar contra la OT de Pronto.","Ordem de serviço ausente — o relatório não pode ser arquivado na OS do Pronto.","Arbeitsauftrag fehlt — der Bericht kann nicht dem Pronto-Auftrag zugeordnet werden.","Ordine di lavoro mancante — il report non può essere archiviato sull’OdL Pronto.","缺少工单——报告无法归档到 Pronto 工单。","作業指示がありません。レポートをProntoの作業指示に紐づけられません。","أمر العمل مفقود — لا يمكن حفظ التقرير على أمر العمل في Pronto.","Не указан наряд-заказ — отчёт нельзя приложить к наряду Pronto."],
    ["No reviewer named.","Aucun réviseur indiqué.","No se indicó revisor.","Revisor não informado.","Kein Prüfer/Freigeber angegeben.","Revisore non indicato.","未填写审核人。","確認者が未入力です。","لم يُذكر اسم المراجع.","Проверяющий не указан."],
    ["Reviewer appears to be the inspector — review must be independent.","Le réviseur semble être l’inspecteur — la revue doit être indépendante.","El revisor parece ser el inspector — la revisión debe ser independiente.","O revisor parece ser o inspetor — a revisão deve ser independente.","Der Prüfer scheint der Inspektor zu sein — die Prüfung muss unabhängig erfolgen.","Il revisore sembra essere l’ispettore — la revisione deve essere indipendente.","审核人似乎就是检查人——审核必须独立进行。","確認者が点検者と同一のようです。確認は独立して行う必要があります。","يبدو أن المراجع هو نفسه المفتش — يجب أن تكون المراجعة مستقلة.","Проверяющий совпадает с инспектором — проверка должна быть независимой."],
    ["Operating condition not recorded (ISO 17359 — results are only comparable at known operating conditions).","Condition de fonctionnement non enregistrée (ISO 17359 — les résultats ne sont comparables que dans des conditions de fonctionnement connues).","Condición de operación no registrada (ISO 17359: los resultados solo son comparables en condiciones de operación conocidas).","Condição de operação não registrada (ISO 17359 — os resultados só são comparáveis em condições de operação conhecidas).","Betriebszustand nicht erfasst (ISO 17359 — Ergebnisse sind nur bei bekannten Betriebsbedingungen vergleichbar).","Condizione di esercizio non registrata (ISO 17359 — i risultati sono confrontabili solo in condizioni di esercizio note).","未记录运行状态（ISO 17359——只有在已知运行条件下结果才具有可比性）。","運転状態が未記録です（ISO 17359 — 結果は既知の運転条件でのみ比較可能）。","لم تُسجَّل حالة التشغيل (ISO 17359 — لا تُقارن النتائج إلا عند ظروف تشغيل معروفة).","Режим работы не записан (ISO 17359 — результаты сопоставимы только при известных условиях эксплуатации)."],
    ["Instrument / sampling device not recorded for the selected method.","Instrument / dispositif de prélèvement non enregistré pour la méthode sélectionnée.","Instrumento / dispositivo de muestreo no registrado para el método seleccionado.","Instrumento / dispositivo de amostragem não registrado para o método selecionado.","Messgerät / Probenahmegerät für die gewählte Methode nicht erfasst.","Strumento / dispositivo di campionamento non registrato per il metodo selezionato.","所选检查方法未记录仪器 / 取样设备。","選択した方法の計器／採取機器が未記録です。","لم يُسجَّل الجهاز / أداة أخذ العينات للطريقة المحددة.","Для выбранного метода не указан прибор / устройство отбора проб."]
  ];

  /* ---------------------------------------------------------------------
     2. PATTERNS WITH VALUES  [regex, [fr, es, pt, de, it, zh, ja, ar, ru]]
        $1 $2 … = captured values (translated again when they are known phrases)
        [[a|b]] = singular|plural ;  [[a|b|c]] = one|few|many (Russian)
     --------------------------------------------------------------------- */
  var PATS = [
    [/^(\d+) points? to check before this report is issued( —)?$/, ["$1 point[[|s]] à vérifier avant l’émission de ce rapport$2","$1 punto[[|s]] por revisar antes de emitir este informe$2","$1 ponto[[|s]] a verificar antes de emitir este relatório$2","$1 Punkt[[|e]] vor Ausgabe dieses Berichts zu prüfen$2","$1 punt[[o|i]] da verificare prima dell’emissione di questo report$2","出具此报告前需检查 $1 项$2","このレポートを発行する前に確認すべき項目：$1 件$2","نقاط يجب التحقق منها قبل إصدار هذا التقرير: $1$2","Перед выпуском отчёта нужно проверить: $1$2"]],
    [/^(\d+) critical$/, ["$1 critique[[|s]]","$1 crítico[[|s]]","$1 crítico[[|s]]","$1 kritisch","$1 critic[[o|i]]","其中 $1 项关键","うち重要 $1 件","منها حرجة: $1","из них критических: $1"]],
    [/^(\d+) check points? not recorded \((\d+) % complete\) — first open: (.+)\.$/, ["$1 point[[|s]] de contrôle non enregistré[[|s]] ($2 % terminé) — premier ouvert : $3.","$1 punto[[|s]] de control sin registrar ($2 % completo) — primero pendiente: $3.","$1 ponto[[|s]] de verificação não registrado[[|s]] ($2 % concluído) — primeiro em aberto: $3.","$1 Prüfpunkt[[|e]] nicht erfasst ($2 % vollständig) — erster offener: $3.","$1 punt[[o|i]] di controllo non registrat[[o|i]] ($2% completato) — primo aperto: $3.","$1 个检查点未记录（已完成 $2%）——第一个未完成项：$3。","$1 件のチェック項目が未記録です（$2% 完了）— 最初の未記入：$3。","$1 نقطة فحص غير مسجّلة (اكتمل $2%) — أول بند مفتوح: $3.","Не записано пунктов: $1 (выполнено $2 %) — первый открытый: $3."]],
    [/^Inspector "(.*)" — give the full name \(first name and surname\)\.$/, ["Inspecteur « $1 » — indiquez le nom complet (prénom et nom).","Inspector «$1» — indique el nombre completo (nombre y apellido).","Inspetor «$1» — informe o nome completo (nome e sobrenome).","Prüfer „$1“ — bitte vollständigen Namen angeben (Vor- und Nachname).","Ispettore «$1» — indica il nome completo (nome e cognome).","检查人“$1”——请填写全名（姓和名）。","点検者「$1」— フルネーム（姓名）を入力してください。","المفتش «$1» — أدخل الاسم الكامل (الاسم الأول واسم العائلة).","Инспектор «$1» — укажите полное имя (имя и фамилию)."]],
    [/^Instrument calibration expired on (.*) — measurements are not valid evidence\.$/, ["Étalonnage de l’instrument expiré le $1 — les mesures ne constituent pas une preuve valable.","La calibración del instrumento venció el $1 — las mediciones no son evidencia válida.","A calibração do instrumento venceu em $1 — as medições não são evidência válida.","Kalibrierung des Geräts am $1 abgelaufen — die Messungen sind kein gültiger Nachweis.","La taratura dello strumento è scaduta il $1 — le misure non sono evidenza valida.","仪器校准已于 $1 过期——测量结果不能作为有效证据。","計器の校正期限が $1 に切れています。測定値は有効な証拠になりません。","انتهت معايرة الجهاز في $1 — القياسات ليست دليلاً صالحاً.","Поверка прибора истекла $1 — измерения не являются действительным свидетельством."]],
    [/^(\d+) checks recorded in (\d+) min \((.*) s per check\) — confirm each point was physically checked\. This note is printed on the report\.$/, ["$1 contrôles enregistrés en $2 min ($3 s par contrôle) — confirmez que chaque point a été physiquement vérifié. Cette note est imprimée sur le rapport.","$1 controles registrados en $2 min ($3 s por control) — confirme que cada punto se verificó físicamente. Esta nota se imprime en el informe.","$1 verificações registradas em $2 min ($3 s por verificação) — confirme que cada ponto foi verificado fisicamente. Esta nota é impressa no relatório.","$1 Prüfungen in $2 Min. erfasst ($3 s je Prüfung) — bestätigen Sie, dass jeder Punkt tatsächlich vor Ort geprüft wurde. Dieser Hinweis wird im Bericht gedruckt.","$1 controlli registrati in $2 min ($3 s per controllo) — conferma che ogni punto è stato verificato fisicamente. Questa nota viene stampata sul report.","$2 分钟内记录了 $1 项检查（每项 $3 秒）——请确认每个检查点都已现场实际检查。此说明将打印在报告上。","$2 分で $1 項目を記録（1項目あたり $3 秒）— 各項目を実際に現場確認したことを確認してください。この注記はレポートに印刷されます。","تم تسجيل $1 بنداً خلال $2 دقيقة ($3 ثانية لكل بند) — تأكد من أن كل بند فُحص فعلياً. تُطبع هذه الملاحظة على التقرير.","Записано проверок: $1 за $2 мин ($3 с на проверку) — подтвердите, что каждый пункт проверен физически. Это примечание печатается в отчёте."]],
    [/^Item (.*) marked OK but the section readings are empty\.$/, ["Point $1 marqué OK mais les mesures de la section sont vides.","El ítem $1 está marcado OK pero las lecturas de la sección están vacías.","O item $1 está marcado OK, mas as leituras da seção estão vazias.","Punkt $1 mit i. O. markiert, aber die Messwerte des Abschnitts sind leer.","Il punto $1 è segnato OK ma le letture della sezione sono vuote.","第 $1 项已标记为合格，但本部分读数为空。","項目 $1 はOKですが、セクションの測定値が空です。","البند $1 معلَّم «مقبول» لكن قراءات القسم فارغة.","Пункт $1 отмечен «ОК», но показания раздела пусты."]],
    [/^Section (.*) — all N\/A without a reason in the comments\.$/, ["Section $1 — tout en S/O sans motif dans les commentaires.","Sección $1 — todo N/A sin motivo en los comentarios.","Seção $1 — tudo N/A sem justificativa nos comentários.","Abschnitt $1 — alles n. z. ohne Begründung in den Kommentaren.","Sezione $1 — tutto N/D senza motivazione nei commenti.","第 $1 部分——全部为不适用，且备注中未说明原因。","セクション $1 — すべて対象外で、コメントに理由がありません。","القسم $1 — كل البنود «غير منطبق» دون ذكر السبب في التعليقات.","Раздел $1 — всё «Н/П» без объяснения в комментариях."]],
    [/^Defect (.*) — NOT OK without finding, corrective action \/ WR number or priority\.$/, ["Défaut $1 — NON OK sans constat, action corrective / n° DT ou priorité.","Defecto $1 — NO OK sin hallazgo, acción correctiva / n.º de SOT o prioridad.","Defeito $1 — NÃO OK sem constatação, ação corretiva / n.º da SS ou prioridade.","Mangel $1 — NICHT i. O. ohne Befund, Korrekturmaßnahme / AA-Nr. oder Priorität.","Difetto $1 — NON OK senza rilievo, azione correttiva / n. RdL o priorità.","缺陷 $1——不合格但缺少发现、纠正措施 / 工作申请号或优先级。","不具合 $1 — NGですが、所見、是正措置／作業依頼番号、優先度のいずれかがありません。","العيب $1 — «غير مقبول» دون ملاحظة أو إجراء تصحيحي / رقم طلب العمل أو أولوية.","Дефект $1 — «НЕ ОК» без замечания, корректирующего действия / № заявки или приоритета."]],
    [/^1 checklist$/, ["1 liste","1 lista","1 lista","1 Checkliste","1 checklist","1 份检查表","1 件のチェックリスト","قائمة فحص: 1","1 чек-лист"]],
    [/^(\d+) checklists$/, ["$1 listes","$1 listas","$1 listas","$1 Checklisten","$1 checklist","$1 份检查表","$1 件のチェックリスト","قوائم الفحص: $1","$1 [[чек-лист|чек-листа|чек-листов]]"]],
    [/^(\d+) checklists? found$/, ["$1 liste[[|s]] trouvée[[|s]]","$1 lista[[|s]] encontrada[[|s]]","$1 lista[[|s]] encontrada[[|s]]","$1 Checkliste[[|n]] gefunden","$1 checklist trovat[[a|e]]","找到 $1 份检查表","$1 件のチェックリストが見つかりました","تم العثور على قوائم: $1","Найдено: $1"]],
    [/^Matching “(.*)”$/, ["Correspond à « $1 »","Coincidencias con «$1»","Resultados para «$1»","Treffer für „$1“","Risultati per «$1»","匹配“$1”","「$1」に一致","مطابقة «$1»","По запросу «$1»"]],
    [/^(\d+) of (\d+) checklists$/, ["$1 sur $2 listes","$1 de $2 listas","$1 de $2 listas","$1 von $2 Checklisten","$1 di $2 checklist","$2 份中的 $1 份","$2 件中 $1 件","$1 من $2 قائمة","$1 из $2 чек-листов"]],
    [/^(\d+) drafts? in progress$/, ["$1 brouillon[[|s]] en cours","$1 borrador[[|es]] en curso","$1 rascunho[[|s]] em andamento","$1 Entwurf[[|e]] in Arbeit","$1 bozz[[a|e]] in corso","$1 份草稿进行中","$1 件の下書き作成中","مسودات قيد العمل: $1","Черновиков в работе: $1"]],
    [/^(\d+) sections · (\d+) check points$/, ["$1 sections · $2 points de contrôle","$1 secciones · $2 puntos de control","$1 seções · $2 pontos de verificação","$1 Abschnitte · $2 Prüfpunkte","$1 sezioni · $2 punti di controllo","$1 个部分 · $2 个检查点","$1 セクション · $2 チェック項目","$1 أقسام · $2 نقطة فحص","Разделов: $1 · пунктов: $2"]],
    [/^Saved just now$/, ["Enregistré à l’instant","Guardado ahora mismo","Salvo agora há pouco","Gerade eben gespeichert","Salvato proprio ora","刚刚保存","たった今保存","حُفظ للتو","Сохранено только что"]],
    [/^Saved earlier$/, ["Enregistré précédemment","Guardado anteriormente","Salvo anteriormente","Zuvor gespeichert","Salvato in precedenza","此前已保存","以前に保存","حُفظ سابقاً","Сохранено ранее"]],
    [/^Saved (\d+) min ago$/, ["Enregistré il y a $1 min","Guardado hace $1 min","Salvo há $1 min","Vor $1 Min. gespeichert","Salvato $1 min fa","$1 分钟前保存","$1 分前に保存","حُفظ منذ $1 دقيقة","Сохранено $1 мин назад"]],
    [/^Saved (\d+) h ago$/, ["Enregistré il y a $1 h","Guardado hace $1 h","Salvo há $1 h","Vor $1 Std. gespeichert","Salvato $1 h fa","$1 小时前保存","$1 時間前に保存","حُفظ منذ $1 ساعة","Сохранено $1 ч назад"]],
    [/^Saved (\d+) days? ago$/, ["Enregistré il y a $1 jour[[|s]]","Guardado hace $1 día[[|s]]","Salvo há $1 dia[[|s]]","Vor $1 Tag[[|en]] gespeichert","Salvato $1 giorn[[o|i]] fa","$1 天前保存","$1 日前に保存","حُفظ منذ $1 يوم","Сохранено $1 [[день|дня|дней]] назад"]],
    [/^Saved (.+)$/, ["Enregistré à $1","Guardado a las $1","Salvo às $1","Gespeichert um $1","Salvato alle $1","已保存 $1","$1 に保存","حُفظ في $1","Сохранено в $1"]],
    [/^(\d+)% recorded · (.*)$/, ["$1 % enregistré · $2","$1 % registrado · $2","$1 % registrado · $2","$1 % erfasst · $2","$1% registrato · $2","已记录 $1% · $2","$1% 記録済み · $2","تم تسجيل $1% · $2","Записано $1% · $2"]],
    [/^(\d+) NOT OK$/, ["$1 NON OK","$1 NO OK","$1 NÃO OK","$1 NICHT i. O.","$1 NON OK","$1 项不合格","$1 件NG","غير مقبول: $1","НЕ ОК: $1"]],
    [/^(.*) · Tag (.*)$/, ["$1 · Repère $2","$1 · Tag $2","$1 · Tag $2","$1 · Kennz. $2","$1 · Tag $2","$1 · 位号 $2","$1 · タグ $2","$1 · الرمز $2","$1 · Тег $2"]],
    [/^(.+?)\s+·\s+Rev ([^\s·]+)(?:\s+·\s+(.*))?$/, ["$1 · Rév. $2[[ · $3|]]","$1 · Rev. $2[[ · $3|]]","$1 · Rev. $2[[ · $3|]]","$1 · Rev. $2[[ · $3|]]","$1 · Rev. $2[[ · $3|]]","$1 · 版本 $2[[ · $3|]]","$1 · 改訂 $2[[ · $3|]]","$1 · المراجعة $2[[ · $3|]]","$1 · Ред. $2[[ · $3|]]"], 'rev'],
    [/^Health (\d+)% · (.*?)( · provisional \((\d+) ?%\))?$/, ["Santé $1 % · $2","Salud $1 % · $2","Saúde $1 % · $2","Zustand $1 % · $2","Salute $1% · $2","健康度 $1% · $2","健全度 $1% · $2","الحالة $1% · $2","Состояние $1% · $2"], 'health'],
    [/^Health (\d+)%$/, ["Santé $1 %","Salud $1 %","Saúde $1 %","Zustand $1 %","Salute $1%","健康度 $1%","健全度 $1%","الحالة $1%","Состояние $1%"]],
    [/^(\d+)% — (.*)$/, ["$1 % — $2","$1 % — $2","$1 % — $2","$1 % — $2","$1% — $2","$1% — $2","$1% — $2","$1% — $2","$1% — $2"]],
    [/^RUL (Stable|[\d.]+ yrs)(.*)$/, ["RUL $1$2","RUL $1$2","RUL $1$2","RUL $1$2","RUL $1$2","RUL $1$2","RUL $1$2","RUL $1$2","RUL $1$2"]],
    [/^([\d.]+) yrs$/, ["$1 ans","$1 años","$1 anos","$1 Jahre","$1 anni","$1 年","$1 年","$1 سنة","$1 лет"]],
    [/^NO-GO · (\d+) critical defects?$/, ["NO-GO · $1 défaut[[|s]] critique[[|s]]","NO-GO · $1 defecto[[|s]] crítico[[|s]]","NO-GO · $1 defeito[[|s]] crítico[[|s]]","NO-GO · $1 kritische[[r|]] Mangel[[|Mängel]]","NO-GO · $1 difett[[o|i]] critic[[o|i]]","NO-GO · $1 项关键缺陷","NO-GO · 重大な不具合 $1 件","NO-GO · عيوب حرجة: $1","NO-GO · критических дефектов: $1"]],
    [/^Incomplete · (\d+) critical open$/, ["Incomplet · $1 point[[|s]] critique[[|s]] ouvert[[|s]]","Incompleto · $1 crítico[[|s]] pendiente[[|s]]","Incompleto · $1 crítico[[|s]] em aberto","Unvollständig · $1 kritische[[r|]] Punkt[[|e]] offen","Incompleto · $1 critic[[o|i]] apert[[o|i]]","未完成 · $1 项关键项未填","未完了 · 重要項目 $1 件が未記入","غير مكتمل · بنود حرجة مفتوحة: $1","Не завершено · открытых критических: $1"]],
    [/^(\d+) of (\d+) checks recorded$/, ["$1 contrôle[[|s]] sur $2 enregistré[[|s]]","$1 de $2 controles registrados","$1 de $2 verificações registradas","$1 von $2 Prüfungen erfasst","$1 di $2 controlli registrati","已记录 $1 / $2 项检查","$2 項目中 $1 項目を記録済み","تم تسجيل $1 من $2 بنداً","Записано $1 из $2 проверок"]],
    [/^(\d+) of (\d+)$/, ["$1 sur $2","$1 de $2","$1 de $2","$1 von $2","$1 di $2","$1 / $2","$1 / $2","$1 من $2","$1 из $2"]],
    [/^(\d+) items? flagged Not OK — see section comments$/, ["$1 point[[|s]] signalé[[|s]] NON OK — voir les commentaires de section","$1 punto[[|s]] marcado[[|s]] NO OK — vea los comentarios de la sección","$1 ponto[[|s]] marcado[[|s]] NÃO OK — veja os comentários da seção","$1 Punkt[[|e]] als NICHT i. O. markiert — siehe Abschnittskommentare","$1 punt[[o|i]] segnalat[[o|i]] NON OK — vedi i commenti di sezione","$1 项标记为不合格——请查看各部分备注","$1 件がNGとしてマーク済み — セクションのコメントを参照","بنود مُعلَّمة «غير مقبول»: $1 — راجع تعليقات القسم","Отмечено «НЕ ОК»: $1 — см. комментарии к разделам"]],
    [/^e\.g\. (.*)$/, ["p. ex. $1","p. ej. $1","p. ex. $1","z. B. $1","es. $1","例如 $1","例：$1","مثال: $1","напр. $1"]],
    [/^Acceptance: (.*)$/, ["Acceptation : $1","Aceptación: $1","Aceitação: $1","Abnahme: $1","Accettazione: $1","验收标准：$1","合格基準：$1","معيار القبول: $1","Приёмка: $1"], 'deep'],
    [/^Target: (.*)$/, ["Cible : $1","Objetivo: $1","Meta: $1","Soll: $1","Obiettivo: $1","目标：$1","目標：$1","الهدف: $1","Цель: $1"], 'deep'],
    [/^Reference: (.*)$/, ["Référence : $1","Referencia: $1","Referência: $1","Referenz: $1","Riferimento: $1","参考：$1","参考：$1","المرجع: $1","Справочно: $1"], 'deep'],
    [/^Corrosion rate: ([\d.]+) mm\/yr — Estimated remaining life: ([\d.]+) yrs$/, ["Vitesse de corrosion : $1 mm/an — Durée de vie restante estimée : $2 ans","Tasa de corrosión: $1 mm/año — Vida remanente estimada: $2 años","Taxa de corrosão: $1 mm/ano — Vida remanescente estimada: $2 anos","Korrosionsrate: $1 mm/Jahr — Geschätzte Restlebensdauer: $2 Jahre","Velocità di corrosione: $1 mm/anno — Vita residua stimata: $2 anni","腐蚀速率：$1 mm/年 — 预计剩余寿命：$2 年","腐食速度：$1 mm/年 — 推定残存寿命：$2 年","معدل التآكل: $1 مم/سنة — العمر المتبقي المقدّر: $2 سنة","Скорость коррозии: $1 мм/год — расчётный остаточный ресурс: $2 лет"]],
    [/^Corrosion rate ([\d.]+) mm\/yr — current reading is AT or BELOW minimum allowable thickness\. Immediate engineering assessment required\.$/, ["Vitesse de corrosion $1 mm/an — la mesure actuelle est ÉGALE ou INFÉRIEURE à l’épaisseur minimale admissible. Évaluation d’ingénierie immédiate requise.","Tasa de corrosión $1 mm/año — la lectura actual está EN o POR DEBAJO del espesor mínimo admisible. Se requiere evaluación de ingeniería inmediata.","Taxa de corrosão $1 mm/ano — a leitura atual está NO ou ABAIXO do espessura mínima admissível. Avaliação de engenharia imediata necessária.","Korrosionsrate $1 mm/Jahr — der aktuelle Messwert liegt AUF oder UNTER der zulässigen Mindestdicke. Sofortige technische Bewertung erforderlich.","Velocità di corrosione $1 mm/anno — la lettura attuale è PARI o INFERIORE allo spessore minimo ammissibile. Richiesta valutazione ingegneristica immediata.","腐蚀速率 $1 mm/年 — 当前读数已达到或低于最小允许厚度。需立即进行工程评估。","腐食速度 $1 mm/年 — 今回の測定値は最小許容肉厚と同等以下です。直ちに技術評価が必要です。","معدل التآكل $1 مم/سنة — القراءة الحالية عند أو أقل من الحد الأدنى المسموح للسماكة. يلزم تقييم هندسي فوري.","Скорость коррозии $1 мм/год — текущее значение равно или ниже минимально допустимой толщины. Требуется немедленная инженерная оценка."]],
    [/^Camera unavailable: (.*)$/, ["Caméra indisponible : $1","Cámara no disponible: $1","Câmera indisponível: $1","Kamera nicht verfügbar: $1","Fotocamera non disponibile: $1","摄像头不可用：$1","カメラを利用できません：$1","الكاميرا غير متاحة: $1","Камера недоступна: $1"]],
    [/^Found: (.*)$/, ["Trouvé : $1","Encontrado: $1","Encontrado: $1","Gefunden: $1","Trovato: $1","已识别：$1","検出：$1","تم العثور على: $1","Найдено: $1"]],
    [/^Opened from work order (.*)$/, ["Ouvert depuis l’ordre de travail $1","Abierto desde la orden de trabajo $1","Aberto a partir da ordem de serviço $1","Aus Arbeitsauftrag $1 geöffnet","Aperto dall’ordine di lavoro $1","已从工单 $1 打开","作業指示 $1 から開きました","فُتح من أمر العمل $1","Открыто по наряду-заказу $1"]],
    [/^Opened for (.*)$/, ["Ouvert pour $1","Abierto para $1","Aberto para $1","Geöffnet für $1","Aperto per $1","已为 $1 打开","$1 用に開きました","فُتح لـ $1","Открыто для $1"]],
    [/^PM task (\S+) has no CM Inspect checklist yet — choose it from the list$/, ["La tâche PM $1 n’a pas encore de liste CM Inspect — choisissez-la dans la liste","La tarea PM $1 aún no tiene lista en CM Inspect — elíjala de la lista","A tarefa PM $1 ainda não tem lista no CM Inspect — escolha-a na lista","Für PM-Aufgabe $1 gibt es noch keine CM-Inspect-Checkliste — bitte aus der Liste wählen","L’attività PM $1 non ha ancora una checklist in CM Inspect — sceglila dall’elenco","PM 任务 $1 尚无 CM Inspect 检查表——请从列表中选择","PMタスク $1 に対応するCM Inspectのチェックリストはまだありません。一覧から選択してください","لا توجد بعد قائمة CM Inspect لمهمة الصيانة $1 — اخترها من القائمة","Для задачи ТО $1 в CM Inspect ещё нет чек-листа — выберите его из списка"]],
    [/^Checklist "(.*)" not found — choose it from the list$/, ["Liste « $1 » introuvable — choisissez-la dans la liste","No se encontró la lista «$1» — elíjala de la lista","Lista «$1» não encontrada — escolha-a na lista","Checkliste „$1“ nicht gefunden — bitte aus der Liste wählen","Checklist «$1» non trovata — sceglila dall’elenco","未找到检查表“$1”——请从列表中选择","チェックリスト「$1」が見つかりません。一覧から選択してください","لم يتم العثور على القائمة «$1» — اخترها من القائمة","Чек-лист «$1» не найден — выберите его из списка"]],
    [/^This device has an unfinished draft of this checklist for WO ([\s\S]*?)\.\n\nOK = start a NEW inspection for WO ([\s\S]*?) \(the old draft is discarded — download its PDF first if needed\)\.\nCancel = open the old draft for WO ([\s\S]*?)\.$/, [
      "Cet appareil contient un brouillon inachevé de cette liste pour l’OT $1.\n\nOK = démarrer une NOUVELLE inspection pour l’OT $2 (l’ancien brouillon est supprimé — téléchargez d’abord son PDF si nécessaire).\nAnnuler = ouvrir l’ancien brouillon de l’OT $3.",
      "Este dispositivo tiene un borrador sin terminar de esta lista para la OT $1.\n\nAceptar = iniciar una inspección NUEVA para la OT $2 (el borrador anterior se descarta; descargue antes su PDF si es necesario).\nCancelar = abrir el borrador anterior de la OT $3.",
      "Este dispositivo tem um rascunho não concluído desta lista para a OS $1.\n\nOK = iniciar uma NOVA inspeção para a OS $2 (o rascunho antigo é descartado — baixe antes o PDF, se necessário).\nCancelar = abrir o rascunho antigo da OS $3.",
      "Auf diesem Gerät liegt ein unfertiger Entwurf dieser Checkliste für AA $1.\n\nOK = NEUE Inspektion für AA $2 starten (der alte Entwurf wird verworfen — ggf. zuerst das PDF herunterladen).\nAbbrechen = alten Entwurf für AA $3 öffnen.",
      "Questo dispositivo contiene una bozza non terminata di questa checklist per l’OdL $1.\n\nOK = avvia una NUOVA ispezione per l’OdL $2 (la vecchia bozza viene scartata — scarica prima il PDF se necessario).\nAnnulla = apri la vecchia bozza per l’OdL $3.",
      "此设备上有该检查表针对工单 $1 的未完成草稿。\n\n确定 = 为工单 $2 开始新的检查（旧草稿将被丢弃——如需请先下载其 PDF）。\n取消 = 打开工单 $3 的旧草稿。",
      "この端末には、作業指示 $1 向けの未完了の下書きがあります。\n\nOK = 作業指示 $2 の新規点検を開始（古い下書きは破棄されます。必要なら先にPDFをダウンロードしてください）。\nキャンセル = 作業指示 $3 の古い下書きを開く。",
      "يوجد على هذا الجهاز مسودة غير مكتملة لهذه القائمة لأمر العمل $1.\n\nموافق = بدء فحص جديد لأمر العمل $2 (تُهمل المسودة القديمة — نزّل ملف PDF الخاص بها أولاً عند الحاجة).\nإلغاء = فتح المسودة القديمة لأمر العمل $3.",
      "На этом устройстве есть незавершённый черновик этого чек-листа для наряда $1.\n\nОК = начать НОВЫЙ осмотр для наряда $2 (старый черновик будет удалён — при необходимости сначала скачайте его PDF).\nОтмена = открыть старый черновик наряда $3."]]
  ];

  /* ---------------------------------------------------------------------
     3. ENGINE
     --------------------------------------------------------------------- */
  var DICT = {};
  ROWS.forEach(function(r){ var o = {}; ORDER.forEach(function(l, i){ o[l] = r[i + 1]; }); DICT[r[0]] = o; });

  var cur = 'en';

  function plural(lang, n){
    if (lang === 'ru'){ var a = n % 10, b = n % 100; return (a === 1 && b !== 11) ? 0 : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? 1 : 2; }
    if (lang === 'fr' || lang === 'pt') return n < 2 ? 0 : 1;
    return n === 1 ? 0 : 1;
  }

  var PACKS = (window.CMI_PACK = window.CMI_PACK || {});   // content packs: CMI_PACK.fr = { covered:[ids], t:{english:translation} }
  var missSet = {};                                           // English fragments still without translation (for the coverage test)
  var HAS_WORDS = /[A-Za-z]{3}/;
  function inner(v){ lastHit = false; var r = lookup(v); if (!lastHit && HAS_WORDS.test(v)) missSet[v] = 1; return r; }

  var lastHit = false;
  function H(v){ lastHit = true; return v; }
  var FREQ = /^(Daily|Weekly|Monthly|Quarterly|Semi-Annual|Annual|Every .*|Shift|[0-9,.]+ ?h)$/i;
  function lookup(t){
    if (cur === 'en') return t;
    var d = DICT[t];
    if (d) return H(d[cur] || t);
    var pk = PACKS[cur];
    if (pk && pk.t && Object.prototype.hasOwnProperty.call(pk.t, t)) return H(pk.t[t]);
    var pm;
    if ((pm = /^— ([\s\S]+)$/.exec(t))) return H('— ' + inner(pm[1]));              // "component — check point" rows
    if ((pm = /^([\s\S]*\S) \(([^()]{1,24})\)$/.exec(t)) && !FREQ.test(pm[2]) && /^\S{1,8}$/.test(pm[2])){   // "Label (unit)" reading fields
      var head = lookup(pm[1]);
      if (head !== pm[1]) return H(head + ' (' + pm[2] + ')');
      if (HAS_WORDS.test(pm[1])){ missSet[pm[1]] = 1; return H(t); }
    }
    for (var i = 0; i < PATS.length; i++){
      var p = PATS[i], m = p[0].exec(t);
      if (!m) continue;
      var tpl = p[1][ORDER.indexOf(cur)];
      if (!tpl) return t;
      var n = parseInt(m[1], 10);
      var out;
      if (p[2] === 'deep'){ return H(tpl.replace(/\$1/g, inner(m[1]))); }
      if (p[2] === 'rev'){
        // "$3" optional tail: keep only when present
        out = tpl.replace(/\[\[ · \$3\|\]\]/, m[3] ? ' · ' + lookup(m[3]) : '').replace(/\$1/g, m[1]).replace(/\$2/g, m[2]);
        return H(out);
      }
      if (p[2] === 'health'){
        out = tpl.replace(/\$1/g, m[1]).replace(/\$2/g, lookup(m[2]));
        if (m[4]) out += { fr:' · provisoire (', es:' · provisional (', pt:' · provisório (', de:' · vorläufig (', it:' · provvisorio (', zh:' · 暂定 (', ja:' · 暫定 (', ar:' · مؤقت (', ru:' · предварительно (' }[cur] + m[4] + ' %)';
        return H(out);
      }
      out = tpl.replace(/\[\[([^\]]*)\]\]/g, function(_, g){
        var parts = g.split('|'); var k = plural(cur, isNaN(n) ? 0 : n);
        return parts[Math.min(k, parts.length - 1)];
      });
      out = out.replace(/\$(\d)/g, function(_, k){ var v = m[+k]; return v == null ? '' : lookup(v); });
      return H(out);
    }
    return t;
  }

  function trStr(s){
    if (cur === 'en' || s == null) return s;
    var t = String(s).replace(/^\s+|\s+$/g, '');
    if (!t) return s;
    var r = lookup(t);
    if (r === t) return s;
    var i = s.indexOf(t);
    return s.slice(0, i) + r + s.slice(i + t.length);
  }

  var textRec = new WeakMap();
  var attrRec = new WeakMap();
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, NOSCRIPT: 1 };

  function skipEl(el){
    for (var e = el; e && e.nodeType === 1; e = e.parentNode){
      if (SKIP[e.tagName] || (e.classList && (e.classList.contains('lang-switch') || e.classList.contains('cmi-notice')))) return true;
    }
    return false;
  }

  function doText(node){
    if (!node.parentNode || skipEl(node.parentNode)) return;
    var v = node.nodeValue, rec = textRec.get(node), src;
    if (rec && v === rec.out) src = rec.src; else src = v;
    var out = trStr(src);
    if (out !== v) node.nodeValue = out;
    textRec.set(node, { src: src, out: out });
  }

  function doAttrs(el){
    if (el.closest && el.closest('.lang-switch')) return;
    var rec = attrRec.get(el); if (!rec){ rec = {}; attrRec.set(el, rec); }
    ATTRS.forEach(function(a){
      if (!el.hasAttribute(a)) return;
      var v = el.getAttribute(a), r = rec[a], src;
      if (r && v === r.out) src = r.src; else src = v;
      var out = trStr(src);
      if (out !== v) el.setAttribute(a, out);
      rec[a] = { src: src, out: out };
    });
  }

  function walk(root){
    if (!root) return;
    if (root.nodeType === 3){ doText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.hasAttribute && ATTRS.some(function(a){ return root.hasAttribute(a); })) doAttrs(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n;
    while ((n = tw.nextNode())){
      if (n.nodeType === 3) doText(n);
      else if (n.hasAttribute && ATTRS.some(function(a){ return n.hasAttribute(a); })) doAttrs(n);
    }
  }

  var metaSrc = {};
  function doHead(){
    if (metaSrc.title == null) metaSrc.title = document.title;
    document.title = cur === 'en' ? metaSrc.title : lookup(metaSrc.title);
    var md = document.querySelector('meta[name="description"]');
    if (md){ if (metaSrc.desc == null) metaSrc.desc = md.getAttribute('content'); md.setAttribute('content', cur === 'en' ? metaSrc.desc : lookup(metaSrc.desc)); }
  }

  var observer = new MutationObserver(function(muts){
    muts.forEach(function(m){
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doAttrs(m.target);
      else m.addedNodes.forEach(walk);
    });
    refreshNotice();
  });
  function observe(){
    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  // Native confirm() dialogs
  var nativeConfirm = window.confirm;
  window.confirm = function(msg){ return nativeConfirm.call(window, trStr(msg)); };

  function setLang(code, persist){
    if (!LANGS.some(function(l){ return l[0] === code; })) code = 'en';
    cur = code;
    var h = document.documentElement;
    h.setAttribute('lang', code);
    h.setAttribute('dir', RTL[code] ? 'rtl' : 'ltr');
    if (persist !== false){ try { localStorage.setItem('cmi_lang', code); } catch (e) {} }
    loadPack(code);
    observer.disconnect();
    doHead();
    walk(document.body);
    observe();
    refreshNotice();
    document.querySelectorAll('.lang-switch select').forEach(function(s){ s.value = code; });
  }

  function makeSwitcher(){
    var w = document.createElement('div');
    w.className = 'lang-switch';
    var s = document.createElement('select');
    s.setAttribute('aria-label', 'Language / Langue / 语言 / اللغة');
    s.setAttribute('translate', 'no');
    LANGS.forEach(function(l){ var o = document.createElement('option'); o.value = l[0]; o.textContent = l[1]; s.appendChild(o); });
    s.value = cur;
    s.addEventListener('change', function(){ setLang(s.value); });
    var globe = document.createElement('span');
    globe.className = 'lang-globe'; globe.setAttribute('aria-hidden', 'true'); globe.textContent = '🌐';
    w.appendChild(globe); w.appendChild(s);
    return w;
  }

  function mount(){
    var spots = [
      document.querySelector('#hubView .org-row'),
      document.querySelector('#catView .home-inner'),
      document.querySelector('#formView .back-row'),
      document.querySelector('#dashView .org-row')
    ];
    spots.forEach(function(sp, i){ if (sp){ var sw = makeSwitcher(); sw.classList.add(i === 1 ? 'lang-abs' : 'lang-flow'); sp.appendChild(sw); } });
  }

  function initialLang(){
    var q = (/[?&]lang=([a-z]{2})/i.exec(location.search) || [])[1];
    if (q && LANGS.some(function(l){ return l[0] === q.toLowerCase(); })) return q.toLowerCase();
    try { var s = localStorage.getItem('cmi_lang'); if (s && LANGS.some(function(l){ return l[0] === s; })) return s; } catch (e) {}
    var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').slice(0, 2).toLowerCase();
    return LANGS.some(function(l){ return l[0] === nav; }) ? nav : 'en';
  }

  /* Coverage test: every visible English fragment that still has no translation in the current language */
  function untranslated(root){
    missSet = {};
    var out = {}, ro = root || document.body;
    var tw = document.createTreeWalker(ro, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null), n;
    function chk(txt){ txt = String(txt).replace(/^\s+|\s+$/g, ''); if (!txt || !/[a-z]{3}/.test(txt)) return; lastHit = false; var r = lookup(txt); if (!lastHit) out[txt] = 1; }
    while ((n = tw.nextNode())){
      if (n.nodeType === 3){ if (n.parentNode && !skipEl(n.parentNode)) { var rec = textRec.get(n); chk(rec ? rec.src : n.nodeValue); } }
      else if (n.hasAttribute){ if (n.closest('.lang-switch')) continue; ATTRS.forEach(function(a){ if (n.hasAttribute(a)){ var rr = attrRec.get(n); chk(rr && rr[a] ? rr[a].src : n.getAttribute(a)); } }); }
    }
    Object.keys(missSet).forEach(function(k){ out[k] = 1; });
    return Object.keys(out);
  }

  var NOTICE = {
    fr:"Le texte des points de contrôle de cette liste n’est pas encore disponible en français : il s’affiche en anglais.",
    es:"El texto de los puntos de control de esta lista aún no está disponible en español: se muestra en inglés.",
    pt:"O texto dos pontos de verificação desta lista ainda não está disponível em português: é exibido em inglês.",
    de:"Der Text der Prüfpunkte dieser Checkliste ist noch nicht auf Deutsch verfügbar: Er wird auf Englisch angezeigt.",
    it:"Il testo dei punti di controllo di questa checklist non è ancora disponibile in italiano: viene mostrato in inglese.",
    zh:"本检查表的检查项文字暂无中文版本，目前以英文显示。",
    ja:"このチェックリストの項目文はまだ日本語版がなく、英語で表示されます。",
    ar:"نص بنود الفحص في هذه القائمة غير متوفر بالعربية بعد، ويُعرض بالإنجليزية.",
    ru:"Текст пунктов проверки этого чек-листа пока недоступен на русском языке и показан на английском."
  };
  function refreshNotice(){
    var host = document.querySelector('#formView .container'), el = document.getElementById('cmiNotice');
    var show = false;
    try {
      var fv = document.getElementById('formView');
      var eq = (typeof currentEquipment !== 'undefined') ? currentEquipment : null;
      var pk = PACKS[cur];
      show = !!(host && fv && fv.style.display !== 'none' && cur !== 'en' && eq && !(pk && pk.covered && pk.covered.indexOf(eq.id) !== -1));
    } catch (e) {}
    if (!show){ if (el) el.remove(); return; }
    if (!el){ el = document.createElement('div'); el.id = 'cmiNotice'; el.className = 'cmi-notice'; el.setAttribute('translate', 'no'); host.insertBefore(el, host.firstChild); }
    var msg = NOTICE[cur] || '';
    if (el.textContent !== msg) el.textContent = msg;
  }

  var packLoading = {};
  function loadPack(code){
    if (code === 'en' || PACKS[code] || packLoading[code]) return;
    packLoading[code] = 1;
    var sc = document.createElement('script');
    sc.src = 'assets/i18n/content-' + code + '.js?v=1.5.0';
    sc.onload = function(){
      var pk = PACKS[code];
      if (pk && pk.t) Object.keys(pk.t).forEach(function(k){ if (k.length > 110) pk.t[k.slice(0, 107) + '…'] = pk.t[k]; });   // truncated standards line on cards
      if (cur === code) refresh();
    };
    sc.onerror = function(){ /* no pack yet for this language: interface only */ };
    document.head.appendChild(sc);
  }
  function refresh(){ observer.disconnect(); walk(document.body); observe(); refreshNotice(); }

  window.CMI18N = { setLang: setLang, t: trStr, langs: LANGS, untranslated: untranslated, get lang(){ return cur; } };

  function start(){
    mount();
    setLang(initialLang(), false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
