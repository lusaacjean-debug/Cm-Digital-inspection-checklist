# Linking any CMMS / EAM to CM Inspect

CM Inspect opens a checklist from a web address. Any system that can hold a hyperlink, a URL field, a note, a text field or a printed QR code on a work order or PM task can launch it. The address has this form:

```
https://lusaacjean-debug.github.io/Cm-Digital-inspection-checklist/?c=<checklist id>&tag=<asset tag>&wo=<work order number>
```

| Part | Meaning |
|---|---|
| `c` (or `eq`) | Checklist id, e.g. `centrifugal-pump` (see docs/CHECKLIST_REGISTER.md) |
| `tag` (or `t`) | Asset number / tag — fills the Tag field |
| `wo` (or `w`) | Work order number — fills the Work order field |
| `by` | Inspector name (optional) |
| `pm` | A PM task number from `data/pm-task-map.js` instead of `c` (Pronto) |

## Build links without typing
**Management dashboard → Team & links → Link any CMMS to a checklist.** Pick the checklist, enter the tag and work order, copy the link. For many assets, open **Bulk links (CSV)**, paste one line per asset (`tag, checklist, work order`) and download the CSV; load that CSV into your CMMS import or PM task text.

## Going back: open the work order from the history
In **Team & links → Open the work order in your CMMS from the history**, paste the address of one work order and replace its number with `{wo}`. Every work-order number in the Asset history table then becomes a clickable link to your CMMS.

## Where to put the link, by system type
| System | Where it usually goes |
|---|---|
| Pronto | Job-card text / long description, or a URL field (see PRONTO_LINKING.md for the PM-task short form) |
| SAP PM, Maximo, Infor EAM | Work-order long text, attachment of type *URL / link*, or a custom field |
| Fiix, UpKeep, other cloud CMMS | "Link" or "Attachment" on the task template |
| No system | A spreadsheet column, or a QR code printed from the link on the paper job card |

Exact field names differ by system and version — check with your CMMS administrator. CM Inspect only needs the address to be clickable or scannable.

## Not included (be clear about it)
- The link **opens** the checklist; the result does not write back into the CMMS automatically. The inspector enters the finding/WR number, and the PDF is attached or the history is exported (CSV) for the CMMS team.
- A two-way integration needs your CMMS's API and IT approval; it is a separate project.
