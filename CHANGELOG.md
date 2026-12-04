# Changelog

All notable changes to CM Inspect. Versions follow *major.minor.patch*: major = structure or numbering change, minor = new checklists or features, patch = content corrections.

## [1.6.2] — 2026-12-04 — real priorities and gearbox with drive and driven
No new features. The P1–P4 scale and its response times are unchanged (P1 Immediate · P2 ≤ 7 days · P3 ≤ 30 days · P4 Next shutdown).
### Changed
- **Default priority is now based on consequence.** When a check point is marked NOT OK and no priority is set, the form suggests one from what the check point protects: P1 safety device or barrier not available (e-stop, guards, interlocks, relief valves, fire protection, isolation, JSA); P2 safety, containment or structural integrity, or the equipment will stop if left (leaks, bearings, vibration, alignment, bolts, foundation, corrosion, lubrication, protection); P3 degradation that can be planned (coating, insulation, liners, wear, drainage, supports, filters); P4 labelling and paperwork. The reason is shown under the field. Asset class A (dashboard) raises P3/P4 by one level. The inspector can always change it, and a priority already chosen or saved in a draft is never overwritten.
- **Review check:** a note appears when a chosen priority is two or more levels from the usual one for that check point, and when four or more defects all have the same priority. Notes do not block the report.
- **Gearbox (Rev 2):** the checklist is now always Motor → Coupling (type chosen) → Gearbox → output coupling → Driven equipment, with new sections F (driven equipment: output coupling, foundation, leaks, seals, load) and G (driven equipment bearings, vibration, lubrication).

## [1.6.1] — 2026-12-04 — optimisation from the first team reports
No new features. Corrections made after reviewing 19 reports issued by the team.
### Changed
- **Health score is now graded.** Before, any component rated 3 forced exactly 59 %, so ten different tanks all scored 59 %. Now: checks are weighted by defect priority (P1 3, P2 2, P3 1.25, P4 0.75); the condition rating score is 60 % average + 40 % weakest component (Good 100, Fair 75, Poor 45, Critical 20, Unsafe 5); with a rating table the result is 60 % ratings + 40 % checks. A Poor component still means the asset cannot be "Good" (max 79); Critical max 49; Unsafe max 24; half or more of the components Poor or worse max 59. On the team's 10 tank reports: 3 stay Poor (59), 7 are Fair (69–74) and now differ by their defects.
- **Rotating equipment checklists:** removed items that only said "Refer to Coupling / Motor checklist" or repeated the Coupling section (motor-to-gearbox alignment, belt tension on jaw crusher and centrifugal fan, pulley guard, screw-conveyor coupling). The structure Motor → Coupling (type chosen) → Driven is unchanged. Revision 1 for: Gearbox, Linear Screen Standard, Mineral Sizer Standard, Jaw Crusher, Centrifugal Fan, Conveyor Belt-Pulleys, Screw Conveyor.
- A defect finding that is only a number (for example "3") now blocks a valid report; a measured value with a unit ("3.2 mm") is accepted. The input prompt now says what to write.
- A report in which no condition check point was answered OK or NOT OK (only N/A or safety) can no longer be issued as valid. A note appears when more than 60 % of the check points are N/A.
- Asset tags that differ only by space, hyphen or underscore ("420 PH 430", "420-PH-430") are now the same asset in the history and plan.
### Fixed
- **Answers, ratings and photos of one asset were carried into the next asset** on the same checklist (identical photos were found in reports for different tanks). When the tag is changed on a form that was already issued, the form now asks to start a clean inspection for the new asset. The inspection start time is reset with it.
### Note
- Health values stored in the history before 1.6.1 keep the old method; trend lines can show a step at this release.

## [1.6.0] — 2026-12-02 — history, plan, shared store, photo evidence
### Added
- **Permanent inspection history**: every issued inspection (PDF download) is stored per asset (checklist + tag) with readings, thickness, health, defects. Trend charts per asset: health over time, wall thickness with corrosion rate and remaining life, any numeric reading, defect life-cycle (open / closed, age). Export JSON / CSV, import JSON.
- **Plan & compliance** tab: planned inspection frequency per asset, overdue and due-soon list, route-compliance figure for the period, plan import from CSV.
- **Photo evidence on defects**: each NOT OK item takes photos on the phone; printed under the defect in the PDF, kept in the history and shown on the asset page; review warns when a P1/P2 defect has none.
- **Shared store** (optional): Google Sheet + Apps Script (`server/Code.gs`) with team key, change log (who changed what), daily backup (30 kept), Drive photo folder, offline queue. Setup: `docs/SHARED_STORE_SETUP.md`.
- **Team & links**: sync settings and status; CMMS link builder for any system (single and bulk CSV); open-work-order template. `docs/CMMS_LINKING.md`.
- `docs/PILOT_PLAN.md`: 4-week pilot on one area with measures and a go / adjust / stop decision.
- Example-data mode for History and Plan (never saved, never synced).
### Changed
- Dashboard has four tabs; the Overview is unchanged and still prints on one page.
- Script and style addresses carry the release number so a new version is never served from an old cache.
### Unchanged on purpose
- Drafts, checklists and the PDF layout are as before; existing drafts load as they did.

## [1.5.1] — 2026-12-02 — report quality
### Changed
- **Overall condition can no longer be better than its worst rated component** (3 Poor, 4 Critical, 5 Unsafe cap the health score). The report headline names the limiting component, e.g. "Condition: Poor — Foundation rated 3 (Poor)".
- Pre-issue review now flags: findings or actions that are only a number or too short to raise as a work request; identical corrective actions on different check points; a component rated Poor or worse with no P1/P2 defect.
- A real Pronto work order number is required to issue a valid report (not for prestart or area routes). Placeholders such as "1" are rejected. Set `WO_REQUIRED = false` in `assets/js/app.js` to relax.
- Management dashboard "Record quality" no longer counts a finding such as "3" as complete.

## [1.5.0] — 2026-12-01
### Added
- **Management dashboard** (one page): decisions required, priority × age matrix, overdue defects, fleet health, closed-on-time rate, record quality, trend, discipline scorecard, ranked assets needing attention; CSV export of open defects, data-file export / import to combine devices, one-page print.
- **Français and Português**: full translation of all 172 checklists (other languages: interface only).
### Changed
- Organisation name shown as "Uranium Plant" throughout (screens, PDF reports, licence).

## [1.3.2] — 2026-10-09
### Fixed
- Offline copy could keep serving the previous release after an update (reports were produced with the old version). The service worker is now network-first: online, every visit uses the latest release; the stored copy is only used without network.

## [1.3.1] — 2026-10-09 — record integrity
### Changed
- Pre-issue review is now a styled panel; each point has **Go to** (jumps to the field or check point). Critical points: unanswered check points, missing tag / inspector / date, self-review, expired calibration.
- A PDF issued with critical points open is marked **DRAFT — NOT A VALID RECORD** (watermark, status box, footer, *Report status* tile).
- Recording-speed check: when checks are answered faster than 5 s each, a note is printed for the reviewer.
- Unanswered check points are reported first; the health score shows as *provisional* until 100 % complete.
- Report tiles: *Completion* and *Report status* replace empty Health / Remaining-life tiles.
- New inspection method: **Oil sampling**.
- CMI-LUB-002 Lube Oil Sampling **Rev 0 → Rev 1**: sample data recorded (sample ID, compartment, lubricant, hour meter, hours on oil, top-up, flush volume, oil temperature, laboratory) and printed in a *Sample data* box on page 1.

## [1.3.0] — 2026-10-08
### Added — inspection standards (ISO/IEC 17020, ISO 17359, ISO 18436, ALCOA+)
- Inspection conditions & traceability: operating condition, load / speed, inspector qualification, test instrument & serial, calibration due date (name, qualification and instrument remembered per device).
- Methods: thermography and ultrasound / UT added to visual and vibration.
- Every answer time-stamped; report shows the inspection time window.
- Unique report number and SHA-256 record fingerprint on every page; closing statement "results relate only to the item inspected".
- Finding, corrective action / WR and priority (P1–P4) on every NOT OK — simple check points included; defects table sorted by priority.
- Pre-issue review before the PDF: traceability, independent reviewer, operating condition, instrument & calibration, readings evidence, all-N/A sections, open defects.
- Works offline after the first visit (service worker, web app manifest).
- docs/STANDARDS_COMPLIANCE.md — compliance matrix for audits.

## [1.2.0] — 2026-10-08
### Changed
- Every checklist now cites its standards (33 rotating checklists previously showed only a department name); a foreign company name removed from the Yard Conveyor checklist.
- Checklist cards show the document number and revision; search finds a checklist by its number (e.g. CMI-ROT-001).
- Browser print: A4 page footer on every page — document number, revision, title, "Uncontrolled when printed", Page x of y.
- Dates in reports and print-outs use one format (YYYY-MM-DD HH:MM).
- PDF and QR libraries served from the repository (assets/vendor) — no dependency on an external CDN; works behind the company firewall.
- Pinch-zoom allowed on phones (accessibility).

## [1.1.1] — 2026-10-05
### Fixed
- Prestart go / no-go: decision calculated from the CRITICAL check points (GO / NO-GO / INCOMPLETE) — shown in the header pill, the PDF result line and the summary tiles (Critical NOT OK, Decision).
- Warning before the PDF when tag / inspector / date are empty, or when the "Critical items OK" declaration contradicts the recorded result.
- PDF section summary now counts N/A; reading notes labelled Target / Reference consistently; result line wraps instead of being cut.

## [1.1.0] — 2026-10-04
### Changed
- Repository restructured: page shell, stylesheet, application, data and checklist families in separate files.
- One numbering scheme everywhere: sections 1…n, check points *section.item* (screen, print, PDF).
- Section titles normalised (no "Section 3 —" / "A. MOTOR" duplicates, consistent capitalisation).
- PDF report: document number & revision in the title band, running header from page 2, controlled footer (doc no., rev., uncontrolled-copy notice, page x of y), defects table referenced by item number.
### Added
- Document register (`data/document-register.js`, `docs/CHECKLIST_REGISTER.md`) — 172 numbered checklists.
- Short Pronto links `?pm=<PM task>&t=<plant item>&w=<work order>` (fit Pronto Task Text).
- 21 standard checklists for Pronto PM tasks (area routes, electric motor, earthing, PFC, lighting, LRS, portable tools, IR survey, HVAC, diesel service, LV service, GET, MEWP, fall protection, bunds, greasing route, trommel).
- Instrument calibration & loop check (transmitters, switches, analysers, flowmeters & weighing).
- Process plant checklists (pressure vessels, PSVs, sulphur furnace & WHB, converter & acid towers, dust collectors, valves, belt filter, filter press, kiln, cooling tower, transformer, switchgear, UPS, gas detection & SIS, cranes, safety showers, fire protection).
- Prestart LV & HME, Hyundai HiMSEN PM package, MCR001 routes, heavy mobile equipment fleet.
- Professional home page with search, drafts in progress, print stylesheet and redesigned PDF.

## [1.0.0] — 2026 (initial)
- Static, rotating and lubrication checklists; drafts, health score, remaining life, PDF export.
