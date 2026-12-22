# Student survey (Google Forms)

Students fill in a **Google Form** inside the lab website. All answers are saved
in Google Forms, where the supervisor reads them with her Google account.

| Who | Where |
|---|---|
| Students | Lab → **Feedback** button → **Student survey**, or the **Student survey** link in the footer. Opens `survey.html`, which shows the Google Form inside the site. |
| Supervisor / staff | Lab footer → **Read feedback (staff)** → **Open responses**. Opens the form's Responses tab in Google (summary charts plus every comment). |

Setting this up takes about 10 minutes and is done once.

## 1. Create the Google Form

1. Sign in to Google with the account that should own the survey (for example the
   project or team account).
2. Go to **script.google.com → New project**.
3. Delete the sample code and paste the whole of
   [`google-form/create_feedback_form.gs`](google-form/create_feedback_form.gs).
4. Near the top, add the supervisor's Google email address:

   ```javascript
   var SUPERVISOR_EMAILS = [
     "supervisor@ou.ac.lk",
   ];
   ```

5. Click **Save**, choose **createFeedbackForm**, and click **Run**. Approve the
   permission request.
6. Open **Execution log**. It prints:

   ```
   --- Paste these two lines into assets/survey-config.js ---
     formUrl: "https://docs.google.com/forms/d/e/…/viewform",
     responsesUrl: "https://docs.google.com/forms/d/…/edit#responses"
   ```

The form, a linked response spreadsheet, and the sharing with the supervisor are
now done. Both files are in the owner's Google Drive.

> Prefer to build the form by hand? Create it in Google Forms, then copy the
> **Send → link** (untick *Shorten URL*) as `formUrl`, and the form's address with
> `#responses` at the end as `responsesUrl`. Share it with the supervisor using
> the **⋮ → Add collaborators** menu.

## 2. Connect the website

1. Open `assets/survey-config.js` and paste the two links:

   ```javascript
   window.GWLAB_SURVEY = {
     formUrl: "https://docs.google.com/forms/d/e/…/viewform",
     responsesUrl: "https://docs.google.com/forms/d/…/edit#responses"
   };
   ```

2. Commit and deploy the site as usual (Cloudflare Pages).
3. Check:
   - `…/survey.html` shows the form inside the page.
   - `…/feedback.html` shows **Student survey responses → Open responses**.
4. Send one test response, look at it in **Responses**, then delete it
   (Responses → ⋮ → *Delete all responses*, or delete the single row).

Until `formUrl` is set, `survey.html` tells students the survey is not open yet.

## 3. How the supervisor reads the feedback

1. Lab footer → **Read feedback (staff)** → **Open responses**
   (or open the form from Google Drive).
2. Sign in with the Google account the survey was shared with.
3. In the **Responses** tab:
   - **Summary**: a chart for every question and a list of all written answers
     (what students liked, what to improve, technical problems, other comments).
   - **Question**: all answers to one question together.
   - **Individual**: one student's full survey at a time.
   - **Link to Sheets** (green icon): every response as a spreadsheet row, for
     sorting, filtering and the SUS score.

**Get an email for each new response:** in the form, **Responses → ⋮ → Get email
notifications for new responses**. Each person who wants emails turns this on for
themselves.

**Add more readers later:** in the form, **⋮ → Add collaborators**, and share the
response spreadsheet the same way.

Answers are only visible to people the form is shared with. The links in
`assets/survey-config.js` are public, but anyone else who opens the responses link
is asked to sign in and is refused.

## What the survey asks

Nine sections, about 10 minutes, anonymous, for final-year Electronics &
Communication Engineering students:

1. Consent (students who decline go straight to the end)
2. Before you started: prior study of the topic, confidence before using the lab
   (no programme or level question: all participants are final-year Electronics &
   Communication Engineering students)
3. How you used the lab: time, devices, tabs used
4. Ease of use: the standard 10-item System Usability Scale (SUS)
5. Learning experience: 10 statements, plus confidence after using the lab
6. Usefulness of each part of the lab
7. Digital Shadow (prototype with sample data; optional)
8. Technical problems
9. Overall satisfaction and written comments

### Working out the SUS score in the Sheet

Each SUS statement is answered 1 (Strongly disagree) to 5 (Strongly agree). For
each student: odd statements score *answer − 1*, even statements score
*5 − answer*; add the ten scores and multiply by 2.5 to get 0–100. Above about 68
is generally read as above-average usability.

## The quick note

The lab also keeps its short "How did that go?" note (in the **Feedback**
dialog, below the survey card). Those notes are stored on the site itself and are
read on the same staff page, under **Quick notes left in the lab**, after signing
in with the staff passphrase (see `SETUP.md`).
