# Student survey → Google Sheet

The website has a student survey at **`/survey.html`** (linked from the Feedback
button and the footer). Each submitted survey becomes **one row in a Google Sheet**.
The link between the two is a small Google Apps Script attached to the Sheet.

Setting it up takes about 5 minutes and is done once.

## 1. Make the Sheet and add the script

1. Create a new Google Sheet (sheets.new), name it for example
   **Groundwave Lab – Student Survey Responses**.
2. In the Sheet, open **Extensions → Apps Script**.
3. Delete the sample code and paste the script below. Click **Save**.

```javascript
/* Receives the Groundwave Lab student survey and adds one row per response. */
var SHEET_NAME = "Responses";
var FORM_ID = "gwlab-survey-v1";

var COLUMNS = [
  "received", "consent", "programme", "level", "prior_study", "confidence_before",
  "time_spent", "devices", "parts_used",
  "sus_1","sus_2","sus_3","sus_4","sus_5","sus_6","sus_7","sus_8","sus_9","sus_10","sus_score",
  "learn_1","learn_2","learn_3","learn_4","learn_5","learn_6","learn_7","learn_8","learn_9","learn_10",
  "confidence_after",
  "useful_1","useful_2","useful_3","useful_4","useful_5","useful_6","useful_7","useful_8","useful_9","useful_10",
  "most_useful", "shadow_1","shadow_2","shadow_3",
  "tech_problems", "tech_details", "satisfaction", "liked", "improve", "comments",
  "submitted_local", "screen"
];

/* Readable second header row, so the Sheet explains itself */
var LABELS = {
  received: "Received (server time)", sus_score: "SUS score (0–100)",
  useful_1: "Useful: Lab", useful_2: "Useful: Animation", useful_3: "Useful: Coverage map",
  useful_4: "Useful: Terrain profile", useful_5: "Useful: Cellular", useful_6: "Useful: Digital Shadow",
  useful_7: "Useful: Models & equations", useful_8: "Useful: Learn", useful_9: "Useful: Experiments",
  useful_10: "Useful: Quiz"
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents || "{}");
    if (d.form !== FORM_ID) return out("ignored");

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(COLUMNS);
      sh.appendRow(COLUMNS.map(function (c) { return LABELS[c] || ""; }));
      sh.setFrozenRows(2);
      sh.getRange(1, 1, 2, COLUMNS.length).setFontWeight("bold");
    }

    d.received = new Date();
    d.sus_score = susScore(d);

    var row = COLUMNS.map(function (c) {
      var v = d[c];
      if (v === undefined || v === null) return "";
      if (typeof v === "string") {
        v = v.slice(0, 2000);
        if (/^[=+\-@]/.test(v)) v = "'" + v;   /* never let an answer run as a formula */
      }
      return v;
    });
    sh.appendRow(row);
    return out("ok");
  } catch (err) {
    return out("error");
  } finally {
    lock.releaseLock();
  }
}

/* System Usability Scale: odd items (score − 1), even items (5 − score), sum × 2.5 */
function susScore(d) {
  var sum = 0;
  for (var i = 1; i <= 10; i++) {
    var v = Number(d["sus_" + i]);
    if (!(v >= 1 && v <= 5)) return "";
    sum += (i % 2 === 1) ? (v - 1) : (5 - v);
  }
  return sum * 2.5;
}

function out(s) {
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.TEXT);
}
```

## 2. Publish the script as a web app

1. In Apps Script click **Deploy → New deployment**.
2. Click the gear next to **Select type** and choose **Web app**.
3. Set:
   - **Execute as:** *Me*
   - **Who has access:** *Anyone*
     (students do not sign in; the script only adds rows, it never shows the Sheet)
4. Click **Deploy**, approve the permission request, and **copy the Web app URL**
   (it ends in `/exec`).

## 3. Connect the website

1. Open `survey.html` and find this line near the top of the script:

   ```javascript
   var SHEET_URL = "";
   ```

2. Paste your URL between the quotes, for example:

   ```javascript
   var SHEET_URL = "https://script.google.com/macros/s/AKfy.../exec";
   ```

3. Commit and deploy the site as usual (Cloudflare Pages).
4. Open `https://groundwave-lab.pages.dev/survey.html`, fill it in once as a test,
   and check that a row appears in the **Responses** tab of the Sheet.
   Delete the test row afterwards.

Until `SHEET_URL` is set, the survey page still works but tells students it cannot
send yet, and keeps their answers on their device.

## What each column means

| Columns | Answer values |
|---|---|
| `consent` … `level` | The option text the student chose |
| `confidence_before`, `confidence_after`, `satisfaction` | 1 (low) to 5 (high) |
| `devices`, `parts_used` | All ticked options, separated by `;` |
| `sus_1` … `sus_10` | 1 = Strongly disagree … 5 = Strongly agree (standard SUS statements, in order) |
| `sus_score` | SUS score 0–100, worked out automatically |
| `learn_1` … `learn_10` | 1–5 agreement with the ten learning statements, in the order shown on the page |
| `useful_1` … `useful_10` | Did not use / Not useful / Slightly useful / Useful / Very useful |
| `shadow_1` … `shadow_3` | 1–5 agreement, blank if the student skipped the Digital Shadow section |
| `submitted_local`, `screen` | Student's device time and screen size (helps spot layout problems) |

Students who answer **No** to the consent question send nothing.

## Changing the questions later

The questions are listed in `survey.html` (`var SECTIONS = [...]`). If you add or
rename a question, add the same key to `COLUMNS` in the Apps Script, then use
**Deploy → Manage deployments → Edit → New version** so the web app picks up the change
(the URL stays the same).
