(() => {
  const STORAGE_KEY = 'portfolio_lang';
  const DOSSIER_ORDER = {
    en: ['en-combined', 'dwss', 'r-station', 'zh-combined'],
    zh: ['zh-combined', 'en-combined', 'dwss', 'r-station'],
  };

  const DICT = {
    en: {
      'doc.lang': 'en',
      'doc.title': 'Jianrui Huang | Digital engineering',
      'doc.description':
        "Jianrui Huang's digital engineering portfolio: traceable Hong Kong public-works DWSS reporting with Power BI Desktop and Word bookmark verification, plus railway BIM modelling and quantity verification at R Station.",
      skip: 'Skip to content',
      'identity.aria': 'Jianrui Huang, introduction',
      'identity.name': 'Jianrui Huang',
      'nav.aria': 'Page sections',
      'nav.dwss': 'DWSS',
      'nav.station': 'R Station',
      'nav.aibim': 'AI Checker',
      'nav.dossiers': 'Dossiers',
      'nav.education': 'Education',
      'nav.contact': 'Contact',
      'lang.aria': 'Language switch',

      'hero.discipline': 'Digital engineering',
      'hero.name': 'Jianrui Huang',
      'hero.bio':
        'I studied civil engineering at Central South University and now read MSc in Digital Management of Built Assets at the University of Hong Kong. My work builds verifiable workflows for public-works site reporting and railway BIM delivery.',
      'hero.demo': 'Open DWSS live demo',
      'hero.pdf': '8-page portfolio PDF',
      'hero.pdfHref': 'assets/digital-engineering-portfolio-en.pdf',

      'index.aria': 'Selected projects',
      'index.dwss.domain': 'Hong Kong public works',
      'index.dwss.title': 'DWSS Reporting Assistant',
      'index.dwss.meta': 'Power BI Desktop, Word bookmark traceability, 26-task evaluation',
      'index.station.domain': 'Railway BIM dissertation',
      'index.station.title': 'R Station Dual-Model Audit',
      'index.station.meta': 'Bentley OpenRail Designer, DGNLib, 7-item code check, Table 4-1 QTO',
      'index.aibim.domain': 'Research prototype (in progress)',
      'index.aibim.title': 'AI BIM Checker',
      'index.aibim.meta': 'Synthetic 16-storey office prototype, deterministic check, human review gate',

      'dwss.kicker': 'Hong Kong public works case study',
      'dwss.heading': 'Traceable DWSS monthly reporting',
      'dwss.p1':
        'Monthly site reports in Hong Kong public works combine inspection requests, site diaries, and safety logs. I led prototype development during an HKU group project and then independently extended it into this portfolio build, using Hong Kong DEVB DWSS Data Standardisation Report v1.2 concepts as a design reference rather than compliance certification.',
      'dwss.h3_1': 'Operational cutoff and safety exceptions',
      'dwss.p2':
        'Across 81 synthetic monthly records at the 31 October cutoff, 78 of 81 (96.30%) Published records enter formal counts while 3 unpublished WIP records remain visible in the quality register and excluded from formal totals. Two safety findings illustrate the management view: <code>SAFE-003</code> closed 5 calendar days past deadline and is complete, whereas <code>SAFE-007</code> remains open and 3 days overdue at cutoff and requires site follow-up. RISC initial requests record a 92.11% (35/38) first-pass rate with 0.23 days average approval lag.',
      'dwss.h3_2': 'Review gate and Word traceability',
      'dwss.p3':
        'Editing any draft sentence resets its review state to <code>Edited</code> with word-level diff and requires re-verification before confirmation. In the exported OOXML Word sample (confirmed by the <code>Automated P1 demo</code> script; 16/16 structural checks passed), 11 claims hold 237 in-text citations linked to 78 unique source bookmarks in Annex B. I manually spot-checked the <code>[SAFE-003]</code> bookmark jump on claim <code>C09</code> in macOS Word. The embedded SHA-256 digest identifies the canonical confirmed snapshot JSON for session verification and is not an e-signature or a legal sign-off.',
      'dwss.h3_3': 'Power BI reconciliation and 26-task check',
      'dwss.p4':
        "Four byte-reconciled CSVs drive a Power BI Desktop dashboard whose 6 DAX measures match independent Python/SQLite checks with zero discrepancy across both full-dataset and Road widening slicers. Backed by 135 automated tests and 5 collector tests, the app runs offline with deterministic rules, templates, and synthetic data (no live LLM and no production DWSS API; built via AI-assisted coding under author-defined engineering rules). On a 26-task synthetic benchmark against <code>gemini-3.5-flash-lite</code> (temperature 0, JSON mode), deterministic rules passed 26/26 versus 15/26 (57.7%), where the external model's 11 failures split into 3 format-only (P06, P11, P12) and 8 substantive counting, cutoff, or unpublished-record leakage errors.",
      'dwss.link.demo': 'Open live demo',
      'dwss.link.pdf': '4-page DWSS portfolio <small>PDF</small>',
      'dwss.link.repo': 'GitHub repository',
      'dwss.link.eval': 'Evaluation log',

      'dwss.tabs.aria': 'DWSS evidence views',
      'dwss.tabs.pbi': 'Power BI dashboard',
      'dwss.tabs.ui': 'Workspace & review diff',
      'dwss.tabs.word': 'Word bookmark trace',

      'dwss.pbi.view': 'DWSS Power BI Monthly Progress & Data Quality Dashboard',
      'dwss.pbi.caption':
        'Power BI Desktop dashboard built from 4 byte-reconciled CSVs. Six DAX measures match Python/SQLite checks with zero discrepancy; SAFE-003 (closed 5 days late) is separated from SAFE-007 (open, 3 days overdue), and 3 WIP records stay in the quality register.',
      'dwss.pbi.alt':
        'Power BI Desktop dashboard showing 78 eligible published records, 96.30% data eligibility, 92.11% RISC first-pass rate, 0.23 days average approval lag, SAFE-003 late closed 5 days versus SAFE-007 overdue 3 days, and 3 WIP records in the quality register.',
      'dwss.pbi.bar': 'Inspect 4K Power BI dashboard',
      'dwss.pbi.figcaption':
        '16:9 Power BI Desktop report: 78/81 eligible Published records (96.30%), 92.11% RISC first-pass rate (35/38), 0.23 days lag, SAFE-003 vs SAFE-007 separation, and 3 Medium WIP quality alerts.',

      'dwss.ui.view': 'DWSS Local Reporting Workspace (Records & Ask)',
      'dwss.ui.caption':
        'Offline static web prototype showing the October 2026 synthetic baseline (78 eligible published records, 3 WIP excluded) and 8 deterministic query types.',
      'dwss.ui.alt':
        'DWSS local reporting workspace showing 78 eligible published records, 3 WIP excluded, 40 RISC inspections, 31 daily records, and 1 open safety finding.',
      'dwss.ui.bar': 'Inspect workspace view',

      'dwss.diff.view': 'Claim C09 Revision Diff & Forced Re-verification',
      'dwss.diff.caption':
        "Editing C09 from '5 days late' to 'closed 5 calendar days past deadline' automatically flips review status to Edited and displays word-level diff until re-verified.",
      'dwss.diff.alt':
        "Review card for claim C09 showing the Edited status badge and word-level diff comparing Original '5 days late' with Revised 'closed 5 calendar days past deadline'.",
      'dwss.diff.bar': 'Inspect C09 word-level diff',
      'dwss.diff.figcaption':
        'Local static workspace paired with the forced re-verification state machine on claim C09.',

      'dwss.word.step1': '1. Main report body in macOS Word (claim C09)',
      'dwss.word.c09.view': 'Word Export Body Excerpt: Claim C09',
      'dwss.word.c09.caption':
        'Native 300 dpi macOS Word capture of claim C09 in the Automated P1 demo export, showing clickable internal hyperlinks [SAFE-001] through [SAFE-007].',
      'dwss.word.c09.alt':
        'Microsoft Word excerpt showing claim C09: SAFE-003 closed 5 calendar days past deadline (due 2026-10-12; closed 2026-10-17) followed by blue hyperlinks SAFE-001 through SAFE-007.',
      'dwss.word.c09.bar': 'Inspect Word body excerpt',

      'dwss.word.step2': '2. Linked Annex B source bookmark (SAFE-003)',
      'dwss.word.annex.view': 'Word Export Annex B Target Bookmark: SAFE-003',
      'dwss.word.annex.caption':
        'Native 300 dpi macOS Word capture of Annex B bookmark SAFE-003 reached directly by clicking [SAFE-003] in C09, showing due_date 2026-10-12 and closed_date 2026-10-17.',
      'dwss.word.annex.alt':
        'Microsoft Word Annex B source entry for SAFE-003 showing publication_status Published, due_date 2026-10-12, closed_date 2026-10-17, and business_status Closed.',
      'dwss.word.annex.bar': 'Inspect Annex B bookmark target',
      'dwss.word.caption':
        'Sample confirmed by the Automated P1 demo script (16/16 OOXML checks passed) and spot-checked in macOS Word by following <code>[SAFE-003]</code> from C09 to Annex B. The SHA-256 digest covers the canonical confirmed snapshot JSON only and is not an e-signature.',

      'dwss.metrics.aria': 'DWSS key verified figures',
      'dwss.metrics.m1.label': 'Eligible Published',
      'dwss.metrics.m1.sub': '96.30% (3 WIP excluded)',
      'dwss.metrics.m2.label': 'Word Traceability',
      'dwss.metrics.m2.sub': 'citations to 78 bookmarks',
      'dwss.metrics.m3.label': '26-Task Benchmark',
      'dwss.metrics.m3.sub': 'vs 15/26 external model',

      'station.kicker': 'Railway BIM dissertation',
      'station.heading': 'One station, two models',
      'station.compare.title': 'R Station',
      'station.compare.manualTag': 'Manual baseline · ~60 h',
      'station.compare.genTag': 'Batch-generated · ~69 s',
      'station.compare.planLabel': 'Plan comparison',
      'station.compare.manualAlt':
        'Full manual station model in plan, showing the branching track layout, platforms and station boundary.',
      'station.compare.genAlt':
        'Full batch-generated station model in plan regenerated from station parameters and templates, showing tracks, turnouts, platforms and planar facilities.',
      'station.compare.sliderAria': 'Compare manual baseline and batch-generated R Station plans',
      'station.compare.presetsAria': 'Comparison split presets',
      'station.compare.presetManual': 'Manual 100%',
      'station.compare.presetSplit': '50 / 50',
      'station.compare.presetGen': 'Generated 100%',
      'station.compare.zoomManual': 'Inspect manual',
      'station.compare.zoomGen': 'Inspect generated',
      'station.compare.manualView': 'R Station Manual Baseline Plan',
      'station.compare.manualCaption':
        'Full plan view of the manual baseline model built in Bentley OpenRail Designer from 2D station drawings (~60 h including workspace setup; 17 tracks, 26 turnouts, 48 fouling posts and signals, 18 buffer stops, 16 planar facilities).',
      'station.compare.genView': 'R Station Batch-Generated Plan',
      'station.compare.genCaption':
        'Full plan view of the batch-generated model regenerated from structured station parameters and templates in Bentley OpenRail Designer (~69 s batch run excluding database and template setup). Exported from a separate viewport with slight framing and shading differences from the manual capture.',
      'station.hero.capLeft': 'Railway station facility modelling, Bentley OpenRail Designer',
      'station.hero.capRight': 'BEng dissertation, Central South University, 2026',
      'station.compare.caveat':
        'Drag the divider or use Left/Right arrow keys to compare, or click either half to open full resolution. Manual baseline (~60 h incl. workspace setup) and batch-generated (~69 s excl. database and template setup) plans were exported from separate viewports with slight framing, scale, and shading differences — intended for layout comparison rather than pixel-exact overlay.',

      'station.p1':
        'How closely does a model generated from design parameters match one built manually from 2D drawings? I tested this on R Station, a 17-track railway station with 26 turnouts, 48 fouling posts and signals, 18 buffer stops, and 16 planar facilities.',
      'station.h3_1': 'Baseline library and dual workflow',
      'station.p2':
        'In Bentley OpenRail Designer, I built the manual baseline from 2D drawings in ~60 h (including workspace setup) and authored a custom Chinese-standard <code>DGNLib</code> turnout and rail library missing from default templates. I then organised the station parameters and ran an existing batch-generation method to regenerate 170+ facility models in ~69 s (excluding database and template setup).',
      'station.h3_2': 'Code checks and quantity verification',
      'station.p3':
        'All 7 selected geometric and operational parameters were checked against <code>TB 10099-2017</code>, <code>TB 10082-2017</code>, and <code>GB 146.2-2020</code>, with most limits encoded in corridor templates and feature definitions; all 7 met the checked requirements. Six of eight facility categories matched exactly. The only differences were drainage length at +114.8 m (0.854%) and fencing length at -1.3 m (0.142%), both within the 5% study comparison threshold and traced to coordinates copied from the 2D plan. Agreement between two models does not establish as-built accuracy.',
      'station.link.pdf': 'Read 4-page R Station portfolio <small>PDF</small>',

      'station.qto.title': 'Facility quantity cross-check',
      'station.qto.source': 'Thesis Table 4-1',
      'station.qto.aria': 'Scrollable R Station facility quantity comparison table',
      'station.qto.col.facility': 'Facility',
      'station.qto.col.metric': 'Metric',
      'station.qto.col.manual': 'Manual',
      'station.qto.col.generated': 'Generated',
      'station.qto.col.gap': 'Gap',
      'station.qto.col.rel': 'Relative gap (0–5%)',
      'station.qto.row.tracks': 'Tracks',
      'station.qto.row.turnouts': 'Turnouts',
      'station.qto.row.signals': 'Fouling posts & signals',
      'station.qto.row.buffers': 'Buffer stops',
      'station.qto.row.planar': 'Planar facilities',
      'station.qto.row.drainage': 'Drainage channels',
      'station.qto.row.walls': 'Walls',
      'station.qto.row.fencing': 'Fencing',
      'station.qto.unit.count': 'Count',
      'station.qto.unit.length': 'Length (m)',
      'station.qto.legend.bar': 'Relative gap drawn to 0–5% scale',
      'station.qto.legend.limit': '5% study comparison threshold',
      'station.qto.legend.formula': 'Gap = Generated − Manual',

      'station.strip.aria': 'R Station model inspection views',
      'station.strip.platform.view': 'R Station 3D Platform & Track Clearance',
      'station.strip.platform.caption':
        '3D corridor model in Bentley OpenRail Designer checking platform-edge offset (1,750 mm from track centreline) and structure gauge limits.',
      'station.strip.platform.alt':
        '3D OpenRail Designer model of railway tracks passing alongside station platforms.',
      'station.strip.platform.label': '3D platform clearance',

      'station.strip.manual.view': 'Manual Baseline Throat Turnouts (DGNLib)',
      'station.strip.manual.caption':
        'Manual baseline throat turnout zone modelled with custom Chinese-standard DGNLib turnouts and rail sections (different camera angle from generated capture).',
      'station.strip.manual.alt': 'Wireframe detail of manual railway station throat turnout layout.',
      'station.strip.manual.label': 'Manual throat (DGNLib)',

      'station.strip.gen.view': 'Batch-Generated Throat Turnouts',
      'station.strip.gen.caption':
        'Batch-generated throat turnout geometry regenerated from structured station parameters (captured from a different camera angle than the manual view).',
      'station.strip.gen.alt': 'Wireframe detail of batch-generated railway station throat turnouts.',
      'station.strip.gen.label': 'Generated throat model',
      'station.strip.note':
        'Click any model view to inspect full resolution. Manual and generated throat captures use different camera angles.',

      'station.code.title': 'Selected 7-item code verification ledger',
      'station.code.subtitle':
        'Thesis Table 4-2 · Most limits encoded in corridor templates and Feature Definitions',
      'station.code.filterAria': 'Filter code checks by standard',
      'station.code.tableAria': 'Selected 7-item railway code verification table',
      'station.code.filter.all': 'All (7)',
      'station.code.filter.tb10099': 'TB 10099-2017 · Track spacing (3)',
      'station.code.filter.tb10082': 'TB 10082-2017 · Turnouts (2)',
      'station.code.filter.gb146': 'GB 146.2-2020 · Clearance (2)',
      'station.code.col.param': 'Checked parameter',
      'station.code.col.std': 'Standard',
      'station.code.col.req': 'Requirement used',
      'station.code.col.val': 'Model value',
      'station.code.col.rule': 'Encoding in OpenRail Designer',
      'station.code.r1.param': 'Main line to A-D track spacing',
      'station.code.r2.param': 'Adjacent A-D track spacing',
      'station.code.r3.param': 'Spacing between main lines',
      'station.code.r4.param': 'No. 9 turnout placement',
      'station.code.r4.req': 'Yard tracks only',
      'station.code.r4.val': 'Yard tracks only',
      'station.code.r5.param': 'Main and A-D turnout type',
      'station.code.r5.req': 'No. 12 or No. 18',
      'station.code.r5.val': '17 × No. 18',
      'station.code.r6.param': 'Platform edge to track centreline',
      'station.code.r7.param': 'Signals & fouling posts to centreline',
      'station.code.rule.template': 'Corridor template & alignment control',
      'station.code.rule.dgnlib': 'Custom DGNLib Feature Definition',
      'station.code.rule.dgnlibManual': 'DGNLib geometry + manual placement check',
      'station.code.rule.platform': 'Corridor template offset limit',
      'station.code.rule.signal': 'Feature Definition & gauge clearance check',
      'station.code.countAll': 'Showing 7 of 7 selected parameters',
      'station.code.scope':
        'A-D = arrival and departure. R Station contains 26 turnouts in total. Covers these 7 selected parameters only — not full statutory compliance.',
      'station.code.extra.summary': 'Additional model controls & 3D clearance sweep',
      'station.code.extra.controls':
        '<strong>Additional model controls:</strong> Minimum 6.25 m tangent length between adjacent turnouts; passenger platform height set to 1,250 mm above rail level.',
      'station.code.extra.sweep':
        '<strong>3D clearance inspection:</strong> Dynamic Cross Section and Coach Sweep checked the GB 146.2-2020 structure gauge profile (2,440 mm max half-width) along checked platform sections; no intrusions found.',

      'aibim.kicker': 'Research prototype · Short paper companion',
      'aibim.heading': 'AI BIM Checker (synthetic 16-storey office prototype)',
      'aibim.p1':
        'Built as an offline interactive companion to my short paper on AI-assisted checking of building information models and conditions for professional sign-off, this prototype explores how language-assisted drafting can be constrained by deterministic engineering verification on a synthetic 16-storey office building model (Harbour Tower).',
      'aibim.h3_1': 'Deterministic rule recalculation and ghost comparison',
      'aibim.p2':
        'Rather than trusting unconstrained model prose for geometric checks, quantitative checks are recalculated deterministically from structured element parameters. Proposed design adjustments are inspected through a pre- vs post-remediation ghost overlay so reviewers can compare original and revised building geometry side by side before accepting a change.',
      'aibim.h3_2': 'Controlled clause extraction and human review gate',
      'aibim.p3':
        'Clause references are extracted under a controlled schema tied directly to verbatim source passages, and every finding passes through an explicit human confirmation gate. Modifying any remediation note or parameter clears the verification flag and requires fresh reviewer confirmation rather than silent pass-through.',
      'aibim.h3_3': 'Explicit scope and ongoing study boundaries',
      'aibim.p4':
        'All model elements and test scenarios come strictly from a synthetic 16-storey office building prototype. Hong Kong statutory and regulatory applicability is unverified, independent four-group controlled experiments are still in progress, and prototype outputs do not constitute professional sign-off or statutory compliance approval.',
      'aibim.link.demo': 'Open visitor interactive demo (?demo)',
      'aibim.tabs.aria': 'AI BIM Checker prototype mechanisms',
      'aibim.tabs.recalc': 'Rule recalculation',
      'aibim.tabs.ghost': 'Ghost overlay',
      'aibim.tabs.clause': 'Clause extraction',
      'aibim.tabs.gate': 'Human gate',
      'aibim.badge.synthetic': 'Synthetic 16-storey prototype',
      'aibim.badge.unverified': 'HK statutory applicability unverified',
      'aibim.badge.nosignoff': 'Not professional sign-off',
      'aibim.svg.s1.h1': 'ELEMENT SCHEMA',
      'aibim.svg.s1.l1': '1F–16F Harbour Tower',
      'aibim.svg.s1.l2': 'Clear height & width',
      'aibim.svg.s1.l3': 'Corridor, door, window, room',
      'aibim.svg.s1.l4': 'Synthetic JSON input',
      'aibim.svg.s1.h2': 'RULE ENGINE',
      'aibim.svg.s1.l5': 'Deterministic parser',
      'aibim.svg.s1.l6': 'Threshold equations',
      'aibim.svg.s1.l7': 'Zero free-text math',
      'aibim.svg.s1.l8': 'Reproducible delta',
      'aibim.svg.s1.h3': 'CHECK LEDGER',
      'aibim.svg.s1.l9': 'Element ID trace',
      'aibim.svg.s1.l10': 'Measured vs limit',
      'aibim.svg.s1.l11': 'Provenance flags',
      'aibim.svg.s1.l12': 'Pending review',
      'aibim.svg.s2.h': 'GHOST DELTA',
      'aibim.svg.s2.l1': '--- Pre-fix ghost',
      'aibim.svg.s2.l2': '─── Post-fix solid',
      'aibim.svg.s2.l3': '16-storey synthetic',
      'aibim.svg.s2.l4': 'elevation preview',
      'aibim.svg.s3.h1': 'SOURCE PASSAGE',
      'aibim.svg.s3.l1': 'Clause ID & excerpt',
      'aibim.svg.s3.l2': 'Fixed local corpus',
      'aibim.svg.s3.l3': 'HK statutory scope:',
      'aibim.svg.s3.l4': 'Unverified (prototype)',
      'aibim.svg.s3.h2': 'STRUCTURED RULE',
      'aibim.svg.s3.l5': 'Target parameter',
      'aibim.svg.s3.l6': 'Operator & threshold',
      'aibim.svg.s3.l7': 'Verbatim citation link',
      'aibim.svg.s3.l8': 'Reviewer audit note',
      'aibim.svg.s4.reset': 'Edit resets gate',
      'aibim.svg.s4.s1': '1. FLAGGED',
      'aibim.svg.s4.d1': 'Rule + clause',
      'aibim.svg.s4.s2': '2. REVIEWED',
      'aibim.svg.s4.d2': 'Human check',
      'aibim.svg.s4.s3': '3. RECORDED',
      'aibim.svg.s4.d3': 'Draft log only',
      'aibim.p.recalc.title': '01 · Deterministic rule recalculation',
      'aibim.p.recalc.desc':
        'Structured building element parameters from the synthetic 16-storey office dataset are evaluated by deterministic checks so arithmetic and geometric thresholds never rely on unverified prose generation.',
      'aibim.p.ghost.title': '02 · Pre- vs post-remediation ghost overlay',
      'aibim.p.ghost.desc':
        'Reviewers toggle pre-remediation dashed ghost geometry against post-remediation solids to verify spatial changes visually alongside recalculated element quantities.',
      'aibim.p.clause.title': '03 · Controlled clause extraction',
      'aibim.p.clause.desc':
        'Candidate clause attributes are extracted into constrained fields paired with source references; Hong Kong statutory applicability remains explicitly unverified pending formal review.',
      'aibim.p.gate.title': '04 · Human confirmation gate',
      'aibim.p.gate.desc':
        'Every finding requires explicit human confirmation; editing any rationale or value resets status to pending review. Prototype logs support study evaluation only and never substitute for professional sign-off.',
      'aibim.metrics.aria': 'AI BIM Checker scope boundaries',
      'aibim.metrics.m1.label': 'Prototype Model',
      'aibim.metrics.m1.val': '16-storey <span>synthetic office dataset</span>',
      'aibim.metrics.m2.label': 'HK Statutory Scope',
      'aibim.metrics.m2.val': 'Unverified <span>not professional sign-off</span>',
      'aibim.metrics.m3.label': 'Four-Group Study',
      'aibim.metrics.m3.val': 'In progress <span>independent evaluation</span>',

      'dossiers.kicker': 'Downloadable dossiers',
      'dossiers.heading': 'Portfolio PDFs',
      'dossiers.intro':
        'Vector A4 editions synced directly from the current case studies. Start with the 8-page combined edition for a complete overview.',
      'dossiers.cta': 'Open PDF',
      'dossiers.en.name': 'Digital Engineering Portfolio (Combined, English)',
      'dossiers.en.meta': '8 pages, DWSS + R Station, 3.2 MB',
      'dossiers.dwss.name': 'DWSS Reporting Assistant Case Study (English)',
      'dossiers.dwss.meta': '4 pages, Power BI, Word trace & 26-task check, 1.2 MB',
      'dossiers.rstation.name': 'R Station Railway BIM Case Study (English)',
      'dossiers.rstation.meta': '4 pages, OpenRail Designer, DGNLib & Table 4-1, 1.7 MB',
      'dossiers.zh.name': '数字工程作品集（中文合订总版）',
      'dossiers.zh.meta': '8 pages, full searchable Chinese vector edition, 4.8 MB',

      'edu.heading': 'Education & tools',
      'edu.hku.date': '2026 – 2027 (expected)',
      'edu.hku.school': 'The University of Hong Kong',
      'edu.hku.degree': 'MSc in Digital Management of Built Assets [MSc(DMBA)]',
      'edu.hku.detail':
        'Short paper (in progress): Review of AI-based checking of building information models and conditions for professional sign-off.',
      'edu.csu.date': '2022 – 2026',
      'edu.csu.school': 'Central South University',
      'edu.csu.degree': 'BEng in Civil Engineering',
      'edu.csu.detail': 'Third Prize Scholarship (2022–23 and 2023–24)',
      'edu.tools.bim.dt': 'BIM & CAD',
      'edu.tools.bim.dd':
        'Bentley OpenRail Designer (corridors, templates, DGNLib), Tekla Structures, Revit, AutoCAD, Onshape',
      'edu.tools.data.dt': 'Data & engineering tools',
      'edu.tools.data.dd':
        'Power BI Desktop (data modelling, DAX), Microsoft Excel (QTO and parameter registers), C++, Unity',
      'edu.tools.std.dt': 'Standards referenced',
      'edu.tools.std.dd':
        'TB 10099-2017, TB 10082-2017, GB 146.2-2020, BS EN 1504, UK CDM / Work at Height / COSHH / RIDDOR',
      'edu.tools.lang.dt': 'Languages',
      'edu.tools.lang.dd':
        'Mandarin (native), English (working proficiency, IELTS 6.5), Cantonese (conversational)',

      'contact.heading': 'Contact',
      'contact.intro':
        'Based in Hong Kong SAR and Shenzhen. For digital engineering, BIM, and built-asset delivery roles, email me at',
      'contact.demo': 'DWSS live demo',

      'footer.note': 'Jianrui Huang · Static digital engineering portfolio',
      'footer.lab': 'Interactive Lab',

      'table.scrollHint': 'Swipe horizontally for all columns →',
      'viewer.close': 'Close',
      'viewer.panAria': 'Scrollable full-size image',
    },

    zh: {
      'doc.lang': 'zh-Hans',
      'doc.title': '黄健睿 | 数字工程作品集',
      'doc.description':
        '黄健睿数字工程作品集：面向香港工务工程的可追溯 DWSS 月度报告工作流（Power BI Desktop 与 Word 书签核验），以及 R 站铁路车站 BIM 双模型与工程量提取（QTO）交叉验证。',
      skip: '跳至正文内容',
      'identity.aria': '黄健睿，页面简介',
      'identity.name': '黄健睿',
      'nav.aria': '页面导航',
      'nav.dwss': 'DWSS',
      'nav.station': 'R 站',
      'nav.aibim': 'AI 校核',
      'nav.dossiers': '作品集',
      'nav.education': '教育',
      'nav.contact': '联系',
      'lang.aria': '语言切换',

      'hero.discipline': '数字工程',
      'hero.name': '黄健睿',
      'hero.bio':
        '本科毕业于中南大学土木工程专业，现于香港大学攻读建设资产数字管理理学硕士 [MSc(DMBA)]。主要围绕香港工务现场报告与铁路车站 BIM 交付，构建可追溯、可复核的数字工程工作流。',
      'hero.demo': '打开 DWSS 在线演示',
      'hero.pdf': '8 页中文总作品集 PDF',
      'hero.pdfHref': 'assets/digital-engineering-portfolio-zh.pdf',

      'index.aria': '精选工程案例',
      'index.dwss.domain': '香港工务工程案例',
      'index.dwss.title': 'DWSS 月报追溯助手',
      'index.dwss.meta': 'Power BI Desktop 看板、Word 书签追溯、26 项合成任务实证评测',
      'index.station.domain': '铁路车站 BIM 毕业设计',
      'index.station.title': 'R 站双模型工程量核验',
      'index.station.meta': 'Bentley OpenRail Designer、中国标准 DGNLib、7 项规范核查、表 4-1 QTO',
      'index.aibim.domain': '研究原型（进行中）',
      'index.aibim.title': 'AI BIM Checker',
      'index.aibim.meta': '合成 16 层办公楼原型、确定性规则复算与人工确认门控',

      'dwss.kicker': '香港工务工程案例',
      'dwss.heading': '可追溯的 DWSS 月度进度报告',
      'dwss.p1':
        '香港工务工程月度现场报告需汇整检验申请（RISC）、施工日志与安全巡查记录。我在香港大学小组项目中主导原型开发，并独立扩展为本作品集版本；系统以香港发展局（DEVB）《DWSS 数据标准化报告 v1.2》的核心概念为设计参考，并非合规认证产品。',
      'dwss.h3_1': '月末截止口径与安全例外闭环',
      'dwss.p2':
        '在截至 10 月 31 日的 81 条合成月度记录中，78/81（96.30%）条已发布（Published）记录纳入正式月报统计，其余 3 条未发布在编（WIP）记录保留在数据质量台账中供检视并排除在正式汇总之外。两条安全隐患条目体现了管理分层：<code>SAFE-003</code> 逾期 5 个自然日后已关闭并完成闭环，而 <code>SAFE-007</code> 截至月末仍未关闭且超期 3 天，需现场持续跟进。RISC 初次申请首检通过率为 92.11%（35/38），平均审批时差 0.23 天。',
      'dwss.h3_2': '审阅门控与 Word 书签追溯',
      'dwss.p3':
        '修订草稿中的任意论断都会将其审阅状态自动重置为 <code>Edited</code>，呈现词级差异对比，并要求重新核验后方可确认发布。在导出的 OOXML Word 样例中（由 <code>Automated P1 demo</code> 脚本确认，16/16 项结构一致性校验全部通过），11 条论断共嵌入 237 处文内引用，直连附录 B 中 78 个唯一来源书签。本人已在 macOS 版 Microsoft Word 中手工抽检论断 <code>C09</code> 内的 <code>[SAFE-003]</code> 书签跳转。内嵌 SHA-256 摘要仅用于会话级校验规范化确认快照 JSON，并非电子签名或法律效力签核。',
      'dwss.h3_3': 'Power BI 对账与 26 项任务基准检验',
      'dwss.p4':
        '4 份逐字节对账的导出 CSV 驱动 Power BI Desktop 看板，其 6 项 DAX 度量值在全量数据及「Road widening」工区切片状态下均与独立 Python/SQLite 复算零偏差。原型配套 135 项自动化测试与 5 项采集器测试，纯本地离线运行确定性规则、模板与合成数据（不调用实时 LLM，亦不接入正式 DWSS 接口；在作者定义的工程规则约束下采用 AI 辅助编程实现）。在 26 项合成任务基准对比中，确定性规则通过 26/26，而外部模型 <code>gemini-3.5-flash-lite</code>（temperature 0、JSON 模式）仅通过 15/26（57.7%），其 11 项未通过拆分为 3 项纯格式问题（P06、P11、P12）与 8 项实质性计数、截止判定或未发布记录泄露错误。',
      'dwss.link.demo': '打开在线演示',
      'dwss.link.pdf': '4 页 DWSS 案例集 <small>PDF</small>',
      'dwss.link.repo': 'GitHub 源码仓库',
      'dwss.link.eval': '评测日志',

      'dwss.tabs.aria': 'DWSS 证据视图切换',
      'dwss.tabs.pbi': 'Power BI 看板',
      'dwss.tabs.ui': '工作台与修订差异',
      'dwss.tabs.word': 'Word 书签追溯',

      'dwss.pbi.view': 'DWSS Power BI 月度进度与数据质量看板',
      'dwss.pbi.caption':
        '基于 4 份逐字节对账 CSV 构建的 Power BI Desktop 看板。6 项 DAX 度量值与 Python/SQLite 复算零偏差；清晰区分 SAFE-003（逾期 5 天已闭环）与 SAFE-007（未闭环且超期 3 天），3 条未发布 WIP 记录留存于数据质量台账。',
      'dwss.pbi.alt':
        'Power BI Desktop 看板截图，显示 78 条合格已发布记录、96.30% 数据合格率、92.11% RISC 首检通过率、0.23 天平均审批时差、SAFE-003 逾期 5 天已闭环与 SAFE-007 超期 3 天未闭环对照，以及质量台账中的 3 条 WIP 记录。',
      'dwss.pbi.bar': '放大查看 4K Power BI 看板',
      'dwss.pbi.figcaption':
        '16:9 Power BI Desktop 看板：78/81 合格已发布记录（96.30%）、92.11% RISC 首检通过率（35/38）、0.23 天平均审批时差、SAFE-003 与 SAFE-007 分层展示及 3 条中等 WIP 质量告警。',

      'dwss.ui.view': 'DWSS 本地报告工作台（记录台账与问答）',
      'dwss.ui.caption':
        '纯本地静态原型，展示 2026 年 10 月合成基准数据集（78 条合格已发布记录，排除 3 条 WIP）及 8 类确定性查询。',
      'dwss.ui.alt':
        'DWSS 本地报告工作台界面，显示 78 条合格已发布记录、排除 3 条 WIP、40 条 RISC 检验、31 条施工日志与 1 条未闭环安全隐患。',
      'dwss.ui.bar': '放大查看工作台视图',

      'dwss.diff.view': '论断 C09 词级差异与强制复核机制',
      'dwss.diff.caption':
        '将 C09 由“5 days late”修订为“closed 5 calendar days past deadline”后，审阅状态自动回退为 Edited 并呈现词级差异，直至重新核验。',
      'dwss.diff.alt':
        '论断 C09 审阅卡片，展示 Edited 状态标记以及对比原文“5 days late”与修订稿“closed 5 calendar days past deadline”的词级差异。',
      'dwss.diff.bar': '放大查看 C09 词级差异',
      'dwss.diff.figcaption': '本地静态报告工作台配合论断 C09 的强制重新核验状态机。',

      'dwss.word.step1': '1. macOS 版 Word 正文摘录（论断 C09）',
      'dwss.word.c09.view': '导出 Word 正文摘录：论断 C09',
      'dwss.word.c09.caption':
        'Automated P1 demo 导出文档在 macOS Word 下的 300 dpi 原生截图，展示论断 C09 中可点击的内部超链接 [SAFE-001] 至 [SAFE-007]。',
      'dwss.word.c09.alt':
        'Microsoft Word 正文摘录，展示论断 C09（SAFE-003 逾期 5 个自然日闭环，到期 2026-10-12，关闭 2026-10-17）及蓝色内部超链接 SAFE-001 至 SAFE-007。',
      'dwss.word.c09.bar': '放大查看 Word 正文摘录',

      'dwss.word.step2': '2. 对应附录 B 来源书签（SAFE-003）',
      'dwss.word.annex.view': '导出 Word 附录 B 目标书签：SAFE-003',
      'dwss.word.annex.caption':
        '在 C09 中点击 [SAFE-003] 直达的附录 B 来源条目 300 dpi 截图，核对 due_date 2026-10-12 与 closed_date 2026-10-17。',
      'dwss.word.annex.alt':
        'Microsoft Word 附录 B 中 SAFE-003 的来源条目，显示 publication_status 为 Published、due_date 为 2026-10-12、closed_date 为 2026-10-17、business_status 为 Closed。',
      'dwss.word.annex.bar': '放大查看附录 B 目标书签',
      'dwss.word.caption':
        '样例由 Automated P1 demo 脚本确认（16/16 项 OOXML 结构校验通过），并在 macOS 版 Word 中手工抽检由 C09 的 <code>[SAFE-003]</code> 跳转至附录 B。SHA-256 摘要仅覆盖规范化确认快照 JSON，并非电子签名。',

      'dwss.metrics.aria': 'DWSS 关键核验指标',
      'dwss.metrics.m1.label': '合格已发布记录',
      'dwss.metrics.m1.sub': '96.30%（排除 3 条 WIP）',
      'dwss.metrics.m2.label': 'Word 追溯引用',
      'dwss.metrics.m2.sub': '直连 78 个附录书签',
      'dwss.metrics.m3.label': '26 项基准评测',
      'dwss.metrics.m3.sub': '外部模型 15/26 通过',

      'station.kicker': '铁路车站 BIM 毕业设计',
      'station.heading': '一座车站，两套模型',
      'station.compare.title': 'R 站全站平面',
      'station.compare.manualTag': '人工基线 · 约 60 小时',
      'station.compare.genTag': '批量再生 · 约 69 秒',
      'station.compare.planLabel': '双模型平面对照',
      'station.compare.manualAlt':
        'R 站人工基线模型全站平面图，展示分岔股道布置、站台与站界轮廓。',
      'station.compare.genAlt':
        'R 站参数化批量再生模型全站平面图，展示由参数数据库与模板重建的股道、道岔、站台与面状设施。',
      'station.compare.sliderAria': '拖动或使用方向键对比 R 站人工基线与批量再生全站平面',
      'station.compare.presetsAria': '对照比例快捷预设',
      'station.compare.presetManual': '人工基线 100%',
      'station.compare.presetSplit': '50 / 50',
      'station.compare.presetGen': '批量再生 100%',
      'station.compare.zoomManual': '放大人工基线',
      'station.compare.zoomGen': '放大批量再生',
      'station.compare.manualView': 'R 站人工基线全站平面图',
      'station.compare.manualCaption':
        '在 Bentley OpenRail Designer 中依据二维图纸手工建立的全站基线模型（约 60 小时，含工作空间配置；含 17 股道、26 组道岔、48 个信号机及警冲标、18 个车挡、16 处面状设施）。',
      'station.compare.genView': 'R 站参数化批量再生全站平面图',
      'station.compare.genCaption':
        '基于结构化车站参数数据库与标准化模板在 Bentley OpenRail Designer 中批量再生的全站模型（仅批量运行约 69 秒，不含数据库与模板准备）。该图导自独立视图窗口，与人工基线图存在轻微取景比例与着色样式差异。',
      'station.hero.capLeft': '铁路车站设施 BIM 建模 · Bentley OpenRail Designer',
      'station.hero.capRight': '本科毕业设计 · 中南大学 · 2026',
      'station.compare.caveat':
        '拖动中线或使用左右方向键对比两套模型，点击任一侧画面或上方按钮可打开原图灯箱。两幅平面图分别导自人工基线（约 60 小时，含工作空间配置）与批量再生（约 69 秒，不含建库与模板准备）独立视图，存在轻微取景比例、视角裁切与着色差异，仅作布局直观对照，不作为像素级叠合校准。',

      'station.p1':
        '基于设计参数批量生成的车站 BIM 模型，与依据二维图纸逐项手工建模的基线模型究竟有多接近？我以 R 站为对象开展双模型验证：全站共 17 股道、26 组道岔、48 个信号机及警冲标、18 个车挡与 16 处面状设施。',
      'station.h3_1': '中国标准构件库与双轨建模流程',
      'station.p2':
        '在 Bentley OpenRail Designer 中，我先依据二维图纸耗时约 60 小时（含工作空间配置）建立人工基线模型，并针对软件默认模板缺失的中国铁路标准，自建了中国标准 <code>DGNLib</code> 道岔与钢轨构件库。随后整理全站设计参数，调用既有批量生成流程在约 69 秒内（不含数据库与模板准备）重建 170+ 个车站设施模型。',
      'station.h3_2': '设计规范校核与工程量提取（QTO）交叉验证',
      'station.p3':
        '依据 <code>TB 10099-2017</code>、<code>TB 10082-2017</code> 与 <code>GB 146.2-2020</code> 对选定的 7 项几何与运用参数逐项核查，多数限值已写入廊道模板与特征定义；7 项参数均满足所查规范要求。8 类设施中有 6 类工程量完全一致（0% 偏差），仅排水沟长度相差 +114.8 m（0.854%）与栅栏长度相差 -1.3 m（0.142%），均处于 5% 研究比较阈值内，并溯源定位为二维平面图坐标人工转录笔误。需注意，两套模型之间的一致性并不能证明绝对竣工精度。',
      'station.link.pdf': '阅读 4 页 R 站案例集 <small>PDF</small>',

      'station.qto.title': '工程量提取（QTO）交叉验证',
      'station.qto.source': '毕业论文表 4-1',
      'station.qto.aria': '可横向滚动的 R 站设施工程量交叉验证表',
      'station.qto.col.facility': '设施类别',
      'station.qto.col.metric': '计量口径',
      'station.qto.col.manual': '人工基线',
      'station.qto.col.generated': '批量再生',
      'station.qto.col.gap': '差值',
      'station.qto.col.rel': '相对偏差（0–5%）',
      'station.qto.row.tracks': '股道',
      'station.qto.row.turnouts': '道岔',
      'station.qto.row.signals': '信号机及警冲标',
      'station.qto.row.buffers': '车挡',
      'station.qto.row.planar': '面状设施',
      'station.qto.row.drainage': '排水沟',
      'station.qto.row.walls': '围墙',
      'station.qto.row.fencing': '栅栏',
      'station.qto.unit.count': '数量',
      'station.qto.unit.length': '长度 (m)',
      'station.qto.legend.bar': '相对偏差按 0–5% 比例尺绘制',
      'station.qto.legend.limit': '5% 研究比较阈值',
      'station.qto.legend.formula': '差值 = 批量再生 − 人工基线',

      'station.strip.aria': 'R 站模型局部检视视图',
      'station.strip.platform.view': 'R 站三维站台与轨道限界模型',
      'station.strip.platform.caption':
        'Bentley OpenRail Designer 三维廊道模型，核查站台边缘距线路中心线 1,750 mm 及建筑限界要求。',
      'station.strip.platform.alt': 'Bentley OpenRail Designer 三维站台与股道局部着色模型。',
      'station.strip.platform.label': '三维站台与限界',

      'station.strip.manual.view': '人工基线咽喉区道岔群（DGNLib）',
      'station.strip.manual.caption':
        '采用自建中国标准 DGNLib 道岔与钢轨断面建立的人工基线咽喉区线框图（与再生视图取景角度不同）。',
      'station.strip.manual.alt': 'R 站人工基线模型咽喉区道岔群线框细节图。',
      'station.strip.manual.label': '人工咽喉区（DGNLib）',

      'station.strip.gen.view': '批量再生咽喉区道岔模型',
      'station.strip.gen.caption':
        '依据结构化车站参数批量再生的咽喉区道岔几何模型（与人工基线视图取景角度不同）。',
      'station.strip.gen.alt': 'R 站批量再生模型咽喉区道岔几何细节图。',
      'station.strip.gen.label': '再生咽喉区模型',
      'station.strip.note': '点击任意缩略图可放大查看原图；人工基线与再生模型的咽喉区截图取景视角不同。',

      'station.code.title': '选定 7 项规范核查台账',
      'station.code.subtitle': '毕业论文表 4-2 · 多数限值已写入廊道模板与特征定义（Feature Definitions）',
      'station.code.filterAria': '按参考规范筛选核查项',
      'station.code.tableAria': 'R 站选定 7 项设计规范核查明细表',
      'station.code.filter.all': '全部（7 项）',
      'station.code.filter.tb10099': 'TB 10099-2017 · 线间距（3）',
      'station.code.filter.tb10082': 'TB 10082-2017 · 道岔规则（2）',
      'station.code.filter.gb146': 'GB 146.2-2020 · 建筑限界（2）',
      'station.code.col.param': '核查项目',
      'station.code.col.std': '参考规范',
      'station.code.col.req': '采用规范要求',
      'station.code.col.val': '模型实测值',
      'station.code.col.rule': 'OpenRail Designer 约束方式',
      'station.code.r1.param': '正线与到发线线间距',
      'station.code.r2.param': '相邻到发线线间距',
      'station.code.r3.param': '正线之间线间距',
      'station.code.r4.param': '9 号道岔布设范围',
      'station.code.r4.req': '仅限其他站线',
      'station.code.r4.val': '仅用于其他站线',
      'station.code.r5.param': '正线及到发线道岔型号',
      'station.code.r5.req': '12 号或 18 号',
      'station.code.r5.val': '17 组 18 号',
      'station.code.r6.param': '站台边缘距线路中心线',
      'station.code.r7.param': '信号机及警冲标距线路中心',
      'station.code.rule.template': '廊道模板与线位参数控制',
      'station.code.rule.dgnlib': '自建 DGNLib 特征定义约束',
      'station.code.rule.dgnlibManual': 'DGNLib 构件定义与人工布设核查',
      'station.code.rule.platform': '廊道模板偏距限值',
      'station.code.rule.signal': '特征定义与限界距离校核',
      'station.code.countAll': '当前显示 7 / 7 项选定核查参数',
      'station.code.scope':
        '注：R 站全站共 26 组道岔（涵盖正线、到发线及其他站线）。本台账仅覆盖选定的 7 项几何与运用参数核查，并非全规范法定合规认证。',
      'station.code.extra.summary': '补充控制参数与三维限界扫查',
      'station.code.extra.controls':
        '<strong>补充控制参数：</strong>相邻道岔间最小夹直线长度设为 6.25 m；旅客站台面高出轨面 1,250 mm。',
      'station.code.extra.sweep':
        '<strong>三维限界扫查：</strong>使用动态横断面（Dynamic Cross Section）与车辆扫掠（Coach Sweep）沿所查站台断面对照 GB 146.2-2020 建筑限界轮廓（最大半宽 2,440 mm）检查，未发现侵限。',

      'aibim.kicker': '研究原型 · 课程短论文配套',
      'aibim.heading': 'AI BIM Checker（合成 16 层办公楼原型）',
      'aibim.p1':
        '本原型系围绕“AI 辅助建筑模型校核与专业签核条件”课程短论文构建的离线交互原型，基于海港中心（Harbour Tower）合成 16 层办公楼模型，探索如何以确定性工程复算与显式审阅门控约束语言辅助校核流程。',
      'aibim.h3_1': '确定性规则复算与整改前后虚影对比',
      'aibim.p2':
        '系统不依赖不受约束的自然语言生成直接下达几何结论，而是基于结构化构件参数开展确定性规则复算；针对拟议整改方案，通过整改前后虚影对比视图呈现原始构件与调整后构件的几何差异，便于审阅人对照复核。',
      'aibim.h3_2': '受控条文提取与人工确认门控',
      'aibim.p3':
        '条文引用按受控结构模式提取并绑定原文摘录，每项核查结论均须经由人工确认门控；一旦修改整改说明或参数值，核验状态即自动重置，要求审阅人重新确认而非静默通过。',
      'aibim.h3_3': '明确研究边界与当前状态',
      'aibim.p4':
        '全部模型构件与测试场景均源自合成 16 层办公楼原型（纯合成数据原型）。香港法例适用性未核定，独立四组对照实验尚在进行中，原型输出仅作研究演示，不构成专业签核或法定合规认定。',
      'aibim.link.demo': '打开访客交互演示（?demo）',
      'aibim.tabs.aria': 'AI BIM Checker 原型核心机制',
      'aibim.tabs.recalc': '规则复算',
      'aibim.tabs.ghost': '虚影对比',
      'aibim.tabs.clause': '条文提取',
      'aibim.tabs.gate': '人工门控',
      'aibim.badge.synthetic': '合成 16 层办公楼原型',
      'aibim.badge.unverified': '香港法例适用性未核定',
      'aibim.badge.nosignoff': '不构成专业签核',
      'aibim.svg.s1.h1': '构件参数架构',
      'aibim.svg.s1.l1': '1F–16F 海港中心原型',
      'aibim.svg.s1.l2': '净高与净宽参数',
      'aibim.svg.s1.l3': '走廊、门、窗与房间',
      'aibim.svg.s1.l4': '合成 JSON 输入',
      'aibim.svg.s1.h2': '确定性规则引擎',
      'aibim.svg.s1.l5': '结构化参数解析',
      'aibim.svg.s1.l6': '几何阈值复算',
      'aibim.svg.s1.l7': '零自由文本估算',
      'aibim.svg.s1.l8': '可复现差值输出',
      'aibim.svg.s1.h3': '校核台账输出',
      'aibim.svg.s1.l9': '构件编号追溯',
      'aibim.svg.s1.l10': '实测与阈值对照',
      'aibim.svg.s1.l11': '尺寸来源待补标注',
      'aibim.svg.s1.l12': '待人工复核队列',
      'aibim.svg.s2.h': '虚影差值对照',
      'aibim.svg.s2.l1': '--- 整改前虚影',
      'aibim.svg.s2.l2': '─── 整改后实体',
      'aibim.svg.s2.l3': '16 层合成办公楼',
      'aibim.svg.s2.l4': '立面局部预览',
      'aibim.svg.s3.h1': '原文条文摘录',
      'aibim.svg.s3.l1': '条文编号与原文引用',
      'aibim.svg.s3.l2': '本地受控语料库',
      'aibim.svg.s3.l3': '香港法例适用性：',
      'aibim.svg.s3.l4': '未核定（研究原型）',
      'aibim.svg.s3.h2': '结构化规则字段',
      'aibim.svg.s3.l5': '核查目标参数',
      'aibim.svg.s3.l6': '判定符与模拟阈值',
      'aibim.svg.s3.l7': '逐字来源链接',
      'aibim.svg.s3.l8': '审阅人核查备注',
      'aibim.svg.s4.reset': '任意修改即重置门控',
      'aibim.svg.s4.s1': '1. 规则标记',
      'aibim.svg.s4.d1': '复算 + 条文',
      'aibim.svg.s4.s2': '2. 人工复核',
      'aibim.svg.s4.d2': '核对并勾选',
      'aibim.svg.s4.s3': '3. 记录日志',
      'aibim.svg.s4.d3': '仅作研究记录',
      'aibim.p.recalc.title': '01 · 确定性规则复算',
      'aibim.p.recalc.desc':
        '从合成 16 层办公楼数据集读取结构化构件参数并执行确定性规则复算，确保几何尺寸与阈值比对不依赖自由文本估算。',
      'aibim.p.ghost.title': '02 · 整改前后虚影对比',
      'aibim.p.ghost.desc':
        '审阅人可切换叠加整改前虚线轮廓与整改后实体构件，将空间几何变化与复算差值同步对照检查。',
      'aibim.p.clause.title': '03 · 受控条文提取',
      'aibim.p.clause.desc':
        '将候选条文要素抽取至受控字段并关联原文摘录；香港法例适用性明确标注为未核定状态，待后续专业核查。',
      'aibim.p.gate.title': '04 · 人工确认门控',
      'aibim.p.gate.desc':
        '每条发现均须人工显式确认；修改任意说明或参数将自动重置待复核状态。原型记录仅供研究评估，不构成专业签核。',
      'aibim.metrics.aria': 'AI BIM Checker 研究边界清单',
      'aibim.metrics.m1.label': '原型数据集',
      'aibim.metrics.m1.val': '16 层 <span>合成办公楼原型</span>',
      'aibim.metrics.m2.label': '香港法例适用性',
      'aibim.metrics.m2.val': '未核定 <span>不构成专业签核</span>',
      'aibim.metrics.m3.label': '独立四组实验',
      'aibim.metrics.m3.val': '进行中 <span>对照评估未结项</span>',

      'dossiers.kicker': '可下载技术档案',
      'dossiers.heading': '作品集 PDF',
      'dossiers.intro': '与当前网页案例同步的矢量 A4 排版版本。建议优先阅读 8 页中文合订总版，快速浏览全部核心内容。',
      'dossiers.cta': '打开 PDF',
      'dossiers.zh.name': '数字工程作品集（中文合订总版）',
      'dossiers.zh.meta': '8 页，完整可检索中文矢量版（DWSS + R 站），4.8 MB',
      'dossiers.en.name': '数字工程作品集（英文合订总版）',
      'dossiers.en.meta': '8 页，DWSS + R 站英文合订版，3.2 MB',
      'dossiers.dwss.name': 'DWSS 报告助手案例集（英文版）',
      'dossiers.dwss.meta': '4 页，Power BI、Word 书签追溯与 26 项任务检验，1.2 MB',
      'dossiers.rstation.name': 'R 站铁路 BIM 案例集（英文版）',
      'dossiers.rstation.meta': '4 页，OpenRail Designer、DGNLib 与表 4-1 工程量核对，1.7 MB',

      'edu.heading': '教育背景与工具',
      'edu.hku.date': '2026 – 2027（预计毕业）',
      'edu.hku.school': '香港大学',
      'edu.hku.degree': '建设资产数字管理理学硕士 [MSc(DMBA)]',
      'edu.hku.detail': '课程短论文（进行中）：面向建筑信息模型的人工智能规范审查与专业签核前提条件综述。',
      'edu.csu.date': '2022 – 2026',
      'edu.csu.school': '中南大学',
      'edu.csu.degree': '土木工程工学学士',
      'edu.csu.detail': '2022–23、2023–24 学年三等奖学金',
      'edu.tools.bim.dt': 'BIM 与 CAD',
      'edu.tools.bim.dd':
        'Bentley OpenRail Designer（廊道、模板与 DGNLib）、Tekla Structures、Revit、AutoCAD、Onshape',
      'edu.tools.data.dt': '数据与工程工具',
      'edu.tools.data.dd': 'Power BI Desktop（数据建模与 DAX）、Microsoft Excel（工程量提取与参数台账）、C++、Unity',
      'edu.tools.std.dt': '参考规范与标准',
      'edu.tools.std.dd':
        'TB 10099-2017、TB 10082-2017、GB 146.2-2020、BS EN 1504、UK CDM / Work at Height / COSHH / RIDDOR',
      'edu.tools.lang.dt': '语言能力',
      'edu.tools.lang.dd': '普通话（母语）、英语（工作语言，IELTS 6.5）、粤语（日常交流）',

      'contact.heading': '联系方式',
      'contact.intro': '常驻中国香港特别行政区与深圳。如涉及数字工程、BIM 及建设资产数字化交付岗位，欢迎通过以下邮箱联系：',
      'contact.demo': 'DWSS 在线演示',

      'footer.note': '黄健睿 · 纯静态数字工程作品集',
      'footer.lab': '交互实验小馆（Interactive Lab）',

      'table.scrollHint': '左右滑动查看完整列 →',
      'viewer.close': '关闭',
      'viewer.panAria': '可滚动原图画布',
    },
  };

  function normalizeLang(value) {
    if (!value) return null;
    const lower = String(value).trim().toLowerCase();
    if (lower === 'zh' || lower === 'zh-cn' || lower === 'zh-hans' || lower === 'cn') return 'zh';
    if (lower === 'en' || lower.startsWith('en-')) return 'en';
    return null;
  }

  function readInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = normalizeLang(params.get('lang'));
      if (fromUrl) return fromUrl;
    } catch {
      // Ignore malformed search strings
    }

    try {
      const fromStorage = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
      if (fromStorage) return fromStorage;
    } catch {
      // Ignore restricted storage environments
    }

    return 'en';
  }

  function reorderDossiers(lang) {
    const list = document.getElementById('dossier-list');
    if (!list) return;
    const order = DOSSIER_ORDER[lang] || DOSSIER_ORDER.en;
    const items = new Map();
    for (const li of list.querySelectorAll('li[data-dossier]')) {
      items.set(li.dataset.dossier, li);
    }
    for (const key of order) {
      const node = items.get(key);
      if (node) list.appendChild(node);
    }
  }

  function syncUrl(lang) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // Ignore environments where history.replaceState is unavailable
    }
  }

  let currentLang = readInitialLang();

  function applyLanguage(lang, { persist = false, updateUrl = false } = {}) {
    const target = normalizeLang(lang) || 'en';
    const pack = DICT[target];
    currentLang = target;

    document.documentElement.lang = pack['doc.lang'];
    document.title = pack['doc.title'];

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', pack['doc.description']);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pack['doc.title']);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', pack['doc.description']);

    for (const el of document.querySelectorAll('[data-i18n]')) {
      const key = el.dataset.i18n;
      if (key in pack) el.textContent = pack[key];
    }

    for (const el of document.querySelectorAll('[data-i18n-html]')) {
      const key = el.dataset.i18nHtml;
      if (key in pack) el.innerHTML = pack[key];
    }

    for (const el of document.querySelectorAll('[data-i18n-alt]')) {
      const key = el.dataset.i18nAlt;
      if (key in pack) el.setAttribute('alt', pack[key]);
    }

    for (const el of document.querySelectorAll('[data-i18n-aria]')) {
      const key = el.dataset.i18nAria;
      if (key in pack) el.setAttribute('aria-label', pack[key]);
    }

    for (const el of document.querySelectorAll('[data-i18n-view]')) {
      const key = el.dataset.i18nView;
      if (key in pack) el.dataset.view = pack[key];
    }

    for (const el of document.querySelectorAll('[data-i18n-caption]')) {
      const key = el.dataset.i18nCaption;
      if (key in pack) el.dataset.caption = pack[key];
    }

    for (const el of document.querySelectorAll('[data-i18n-href]')) {
      const key = el.dataset.i18nHref;
      if (key in pack) el.setAttribute('href', pack[key]);
    }

    reorderDossiers(target);

    for (const btn of document.querySelectorAll('.lang-btn[data-lang]')) {
      const active = btn.dataset.lang === target;
      btn.setAttribute('aria-pressed', String(active));
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore restricted storage environments
      }
    }

    if (updateUrl) {
      syncUrl(target);
    }

    document.dispatchEvent(new CustomEvent('site:langchange', { detail: { lang: target } }));
  }

  for (const btn of document.querySelectorAll('.lang-btn[data-lang]')) {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang, { persist: true, updateUrl: true });
    });
  }

  window.siteI18n = {
    getLang: () => currentLang,
    setLang: (lang) => applyLanguage(lang, { persist: true, updateUrl: true }),
    formatSplitValueText: (pct) => {
      const genPct = 100 - pct;
      if (currentLang === 'zh') {
        return `人工基线 ${pct}%，批量再生 ${genPct}%`;
      }
      return `${pct}% manual baseline, ${genPct}% batch-generated`;
    },
    formatCodeCount: (shown, total, filterStd) => {
      if (currentLang === 'zh') {
        return filterStd === 'all'
          ? `当前显示 ${shown} / ${total} 项选定核查参数`
          : `已按 ${filterStd} 筛选：显示 ${shown} / ${total} 项`;
      }
      return filterStd === 'all'
        ? `Showing ${shown} of ${total} selected parameters`
        : `Filtered by ${filterStd}: showing ${shown} of ${total} parameters`;
    },
  };

  // Persist URL-chosen language if explicitly specified via ?lang=
  const hasUrlParam = (() => {
    try {
      return Boolean(normalizeLang(new URLSearchParams(window.location.search).get('lang')));
    } catch {
      return false;
    }
  })();

  applyLanguage(currentLang, { persist: hasUrlParam, updateUrl: false });
})();
