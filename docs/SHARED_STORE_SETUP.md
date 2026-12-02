# Shared store — setup guide (Google Sheet + Apps Script)

Uranium Plant · Engineering Department · Asset Health & Integrity · CM Inspect v1.6.0

**What you get:** every issued inspection (readings, thickness, health, defects, defect photos) is saved on the team's Google Sheet, so all phones and PCs see the same history; a **Log** sheet records who pushed or changed what and when; a **daily backup copy** of the Sheet is made in Google Drive (last 30 kept).

**What it is not:** it is not an enterprise-grade secured system. Read "Honest limits" at the end before you use it for anything beyond the pilot.

Time needed: about 10 minutes, once. You need a Google account (a company Google Workspace account is better than a personal one).

---

## Part 1 — Create the Sheet and paste the script

1. Open **https://sheets.google.com** and click **Blank spreadsheet**.
2. Click the title (top left, "Untitled spreadsheet") and rename it **CM Inspect — Shared Store**.
3. In the menu click **Extensions → Apps Script**. A new tab opens with a file called `Code.gs`.
4. Click inside the code box, press **Ctrl+A** (select all) and **Delete**.
5. Open the file **`server/Code.gs`** from this project (on your computer, in Notepad), press **Ctrl+A**, **Ctrl+C**, go back to the Apps Script tab and press **Ctrl+V**.
6. Find the line near the top: `var TEAM_KEY = 'CHANGE-THIS-TO-YOUR-OWN-SECRET';`
   Replace the text between the quotes with your own secret of **12 or more characters** (letters and numbers, no spaces), for example `Uranium-APP-7342-pilot`. Write it down — you will type the same key on every phone.
7. Click the **Save** icon (floppy disk) or press **Ctrl+S**. Name the project **CM Inspect store** if asked.

## Part 2 — Run the setup once

1. In the toolbar, next to **Run**, there is a function drop-down. Choose **setup**.
2. Click **Run**.
3. Google shows **Authorization required**. Click **Review permissions**, choose your account, click **Advanced → Go to CM Inspect store (unsafe)** (this wording is normal for your own scripts), then **Allow**.
4. Wait for **Execution completed** in the log at the bottom. The Sheet now has three tabs: **Records**, **Plan**, **Log**. Google Drive now has two folders: **CM Inspect Photos** and **CM Inspect Backups**, and the daily backup (02:00) is switched on.

## Part 3 — Publish it as a web app

1. Click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Description: `CM Inspect v1.6.0`.
4. **Execute as:** `Me`.
5. **Who has access:** `Anyone`.  
   (This is required so phones can reach it without Google sign-in. The team key is what protects the data.)
6. Click **Deploy**. Click **Authorize access** again if asked.
7. Copy the **Web app URL** (ends in `/exec`). Send it to yourself (email or WhatsApp) so you can paste it on your phone.

> Whenever you edit the script later: **Deploy → Manage deployments → pencil icon → Version: New version → Deploy**. The URL stays the same.

## Part 4 — Connect CM Inspect (do this on each phone / PC)

1. Open CM Inspect.
2. Tap **Management dashboard → Team & links**.
3. Paste the **Web-app URL**, type the **Team key**, type **your name** (this name appears in the Log).
4. Tap **Save**, then **Test connection**. You should see: *Connection OK — 0 record(s) in the shared store.*
5. Tap **Sync now**. From now on, every PDF you issue is uploaded automatically. If there is no signal, the inspection waits on the phone and is uploaded when the connection returns. The status line shows *"n inspection(s) waiting to upload"*.

If the test fails, the message tells you why: *Wrong team key* (retype it), or *Unexpected reply* (the URL must end in `/exec` and access must be **Anyone**).

## Part 5 — Use it on an iPhone

1. Open the CM Inspect link in **Safari**.
2. Tap the **Share** icon → **Add to Home Screen** → **Add**. Open CM Inspect from the new icon.
3. Do Part 4 inside the app from the home-screen icon.

**Important for iPhone:** Safari can erase website data for sites that have not been opened for about seven days. A home-screen app is better protected, and once the inspection has synced it is safe in the Sheet anyway. Rule for the team: *issue the PDF, then check the status line says "Nothing waiting".*

## Part 6 — What you can see in the Sheet

| Sheet | Content |
|---|---|
| **Records** | One row per inspection (asset, tag, work order, date, inspector, health, verdict, defects). The full record is stored in the grey columns on the right — do not edit them. |
| **Plan** | The shared inspection plan (frequencies). |
| **Log** | Time, user, action (CREATE / UPDATE / PLAN / BACKUP / DENIED), record, and what changed — for example `health 82 -> 70; defects 1 -> 2`. Append-only: the app never edits or deletes log lines. |

Daily backups: Google Drive → **CM Inspect Backups**. To restore, open the newest copy and use it as the store (re-deploy its script and update the URL), or copy rows back.

## Honest limits

- **Protection is a shared team key**, not individual logins. Anyone who has the key can read and write. Share it only with the pilot team, change it (edit `TEAM_KEY`, save, deploy a new version) when someone leaves, and never put it in GitHub.
- **Names in the Log are typed by users**, so they record who *says* they made the change, not a verified identity.
- **Photos are stored in your Google Drive** in a private folder; they are not public.
- **This has been tested against a faithful simulation of Google's services, not on a live Google account.** The first live run is part of the pilot — expect to fix small things.
- **Plant data on a personal Google account** may break company policy. Ask IT / the Engineering Manager before using real inspection data; use a company account where possible.
- The public GitHub site contains the checklists. Do not put the team key, work-order data or the Sheet link in the repository.
- Limits of Google: about 20,000 Apps Script calls per day on a free account — far more than a 10-person team needs.
