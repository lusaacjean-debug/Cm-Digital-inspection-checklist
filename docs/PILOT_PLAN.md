# 4-week pilot — CM Inspect v1.6

Uranium Plant · Engineering Department · Asset Health & Integrity

**Purpose:** prove, on one area, that the inspection tool gives records the team trusts, that the history and plan are used, and find what must be fixed before the whole plant uses it. The pilot ends with a **go / adjust / stop** decision made on measured numbers, not opinion.

## Scope
- **One area:** Acid Production Plant (recommended — the team and checklists are already in use).
- **Assets:** 15–25 assets that matter (mix of rotating, static, lube and one route). Enter each in **Management dashboard → Plan & compliance** with its frequency.
- **People:** the inspectors who normally cover the area (up to 10), one reviewer, one pilot owner (you), the Engineering Manager as sponsor.
- **Out of scope:** other areas, CMMS integration beyond the link on the work order, changes to checklist content during the pilot (log them, change after).

## Before day 1 (setup week — 2 days)
1. Do `docs/SHARED_STORE_SETUP.md` (Google Sheet, key, URL). Company account if possible; get IT's agreement.
2. Put every pilot phone on the home screen; each person enters the URL, key, and **their own name**; **Test connection** shows OK.
3. Enter the plan: asset tag, checklist, frequency, area (use **Import plan from CSV** if you have a list).
4. Put the CM Inspect link on each pilot work order (Team & links → link builder; any CMMS).
5. Record the **baseline** (below) from last month's paper/old process.
6. 30-minute toolbox talk: *issue the PDF → check "Nothing waiting" → photo every P1/P2 defect*.

## Weekly rhythm
| Week | Focus | Meeting (20 min, same day each week) |
|---|---|---|
| 1 | Use as normal. Don't coach beyond the basics. Collect problems. | Walk the Log; list every confusion, error, workaround. |
| 2 | Fix the top 3 problems from week 1 (a patch release). Re-brief the team. | Plan compliance: why is anything overdue? |
| 3 | Use history: before each inspection, look at the asset's last trend. Close defects. | Review defects open > SLA; photo quality. |
| 4 | Full normal operation, no help. Final measures. | Go / adjust / stop decision with the Engineering Manager. |

## Success measures (measured from the app, not estimated)
| Measure | Where to read it | Baseline | Target by week 4 |
|---|---|---|---|
| Route compliance (planned inspections done on time) | Plan & compliance | from old process | ≥ 90 % |
| Overdue inspections at end of week | Plan & compliance | — | ≤ 10 % of plan |
| Reports issued as VALID (not DRAFT) | Overview → record quality | — | ≥ 95 % |
| P1/P2 defects with photo evidence | Asset history → defects | 0 % | ≥ 90 % |
| Defects with usable finding + action | Overview → record quality | — | ≥ 90 % |
| Inspections reaching the shared store | Team & links (pending = 0), Records sheet | — | 100 % within 24 h |
| Defect closed within SLA (P1 1 d, P2 7 d, P3 30 d) | Overview | — | ≥ 80 % |
| Inspector effort per inspection (minutes, ask 5 people) | Interview | — | no increase vs baseline |
| "Would you keep using it?" (inspectors, yes/no) | Week-4 meeting | — | ≥ 80 % yes |

## What gets measured about the tool itself
Keep a simple **Fixes list** (a Sheet tab or paper): date, who, what happened, severity (blocks work / annoys / idea), what we changed, version released. At week 4 count: blockers fixed, blockers open, ideas postponed.

## Decision at end of week 4
- **Go:** targets met or within 10 points and no open blocker → extend to the next area.
- **Adjust:** one or two measures missed with a clear cause → fix and repeat two weeks on the same area.
- **Stop:** repeated blockers or the team does not use it → record why; keep the paper process.

## Risks to watch
| Risk | Control |
|---|---|
| Phone data erased before upload (iPhone) | Home-screen app; check "Nothing waiting" after every issue |
| Team key shared outside the team | Change key at end of pilot; log reviewed weekly for DENIED lines |
| Plant data on a non-company Google account | Decide with IT before day 1 |
| Inspectors skip photos because it is slow | Photos are compressed on the phone; coach in week 2 |
| Two people inspect the same asset on one phone | Each inspector uses their own phone |
| Pilot results look good only because everyone is watching | Week 4 runs with no coaching |
