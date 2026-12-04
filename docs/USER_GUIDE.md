# User guide — inspectors and supervisors

## Open the right checklist
* **From the work order** — tap / copy the CM Inspect link in the Pronto task text (`lusaacjean-debug.github.io/Cm-Digital-inspection-checklist/?pm=…`).
* **From a QR label** on the equipment — the tag is filled in automatically.
* **From the home page** — search (e.g. "pump", "PSV", "1000 h") or pick a discipline.

## Complete it
1. Header: date, WO number (or scan the WO QR code), inspector, reviewer, equipment tag, methods.
2. Open **Inspection conditions & traceability**: operating condition and load, your qualification, instrument and serial number, calibration due date (remembered for next time).
3. Each check point: **OK**, **NOT OK** or **N/A** against the acceptance criterion shown under it.
4. **NOT OK** needs a finding and a corrective action. Raise a Pronto **work request**, type its number in *Corrective action / WR No.* and set the **priority**: P1 Immediate · P2 ≤ 7 days · P3 ≤ 30 days · P4 Next shutdown. When you mark a point NOT OK the form suggests a priority from the consequence (safety device missing = P1; leak, bearing, alignment, structure = P2; planned degradation = P3; labelling or paperwork = P4) and shows why. Change it if what you found is worse or better.
5. Enter readings, thickness (remaining life is calculated) and photos where asked.
6. The draft saves automatically on the device.

## Report and close
1. **Download PDF** — answer the *pre-issue review* points first (missing data, reviewer, calibration, readings, open defects) — file name starts with the WO number.
2. Pronto → Work Orders → open the WO → **Attached** → add the PDF.
3. Enter hours and a short comment (health %, WR numbers), complete the WO.

**Rule: no PDF attached = job not finished.**

## Referencing a defect
Quote the document number and item, e.g. *"CMI-ROT-025 item 4.2 — seal leaking"*. The same number is on screen, in print and in the PDF.

## Printing
Use **Print** (A4). The print-out shows every section expanded, only the selected result, and a sign-off table.

## Offline
After the first visit the site works without network. Drafts stay on the device; download the PDF when back in coverage if needed.


## New in v1.6 — history, plan, photos, shared store

**Photos on defects.** When you mark a check point NOT OK, an *Add photo* button appears under the finding. Take the photo on the spot (phone camera opens). The photo is printed under that defect in the PDF. P1 and P2 defects should always have one — the review panel reminds you.

**History.** Every time you download a PDF the inspection is saved permanently on this device (and on the shared store, if connected). Open **Management dashboard → Asset history**, tap an asset, and see health, wall thickness (with corrosion rate and remaining life), readings and defects over time. Re-downloading the same inspection (same checklist, tag, work order, date) updates it, it does not duplicate it.

**Plan & compliance.** Enter each asset with how often it must be inspected. The list shows what is overdue or due soon, and the route-compliance figure for the last 30 days.

**Team & links.** Connect to the shared Google Sheet (see `docs/SHARED_STORE_SETUP.md`). Status line: *Nothing waiting* means everything you issued is on the shared store. Also builds the link to put on a work order in any CMMS (`docs/CMMS_LINKING.md`).

**Remember:** history is created when the PDF is issued. A draft that was never issued is not in the history.


## How the health score works (v1.6.1)
- **Checks:** OK compared with NOT OK in each section. A serious defect (P1) counts more than a minor one (P4). N/A is ignored.
- **Condition ratings** (tanks, structures): 1 Good, 2 Fair, 3 Poor, 4 Critical, 5 Unsafe. The score blends the average rating with the weakest component.
- **Limits:** one Poor component means the asset cannot be called Good. One Critical component means at most 49. Half or more of the components Poor means at most 59.
- **Bands:** 80+ Good · 60–79 Fair — Monitor · 40–59 Poor — Plan repair · below 40 Critical — Urgent.
- The score supports the decision; it does not replace the inspector's judgement or the defect list.

## One asset per inspection
After you issue a PDF, entering a different tag on the same checklist asks whether to start a clean inspection. Choose **OK** for a new asset — answers, ratings, readings and photos from the previous asset are cleared. Choose **Cancel** only to correct a typing mistake in the tag.
