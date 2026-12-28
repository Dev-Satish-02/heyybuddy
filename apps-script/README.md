# Waitlist backend (Google Apps Script)

One-time setup, signed in as devsatish08@gmail.com (the owner of the "Buddy Waitlist" sheet):

1. Open https://script.google.com/home and click New project.
2. Replace the contents of Code.gs with apps-script/Code.gs from this repo. Save.
3. Click Deploy > New deployment > gear icon > Web app.
   - Execute as: Me
   - Who has access: Anyone
4. Click Deploy, then Authorize access and allow it (it needs Google Sheets access).
5. Copy the Web app URL (ends in /exec).
6. Put that URL in site.js as the value of `WL` (search for `WL="`), commit and push.

Until `WL` is set, the waitlist form keeps the old "send it from your own mail" flow.

Rows land in the Signups tab: Timestamp, Email, Name, Source page, Referrer, User agent,
then Interests, Glasses, First ask (headers added by the script on first save).
After editing Code.gs later, use Deploy > Manage deployments > edit > New version.
