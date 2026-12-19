/**
 * Groundwave Lab survey: remove the "study programme" and "level of study"
 * questions from the form that is already live.
 *
 * Everyone taking the survey is a final-year Electronics & Communication
 * Engineering student, so those two questions are not needed.
 *
 * HOW TO USE (once)
 * 1. Sign in to Google with the account that owns the survey.
 * 2. Go to https://script.google.com -> New project, paste this file, Save.
 * 3. Choose "updateLiveForm" and click Run. Approve the permission request.
 * 4. Open "Execution log" to see what changed.
 *
 * Responses already received are kept. The website does not need to change:
 * the form link stays the same.
 */

var FORM_ID = "1hYP29Dep5pdGIp3fWuWSzTDDaJg9d_FHE2JxhtynwFw";

function updateLiveForm() {
  var form = FormApp.openById(FORM_ID);
  var removeTitles = ["Your study programme", "Year / level of study"];
  var removed = [];

  form.getItems().forEach(function (item) {
    var t = item.getTitle();
    if (removeTitles.indexOf(t) >= 0) {
      form.deleteItem(item);
      removed.push(t);
    } else if (item.getType() === FormApp.ItemType.PAGE_BREAK && t === "About you") {
      item.asPageBreakItem()
        .setTitle("Before you started")
        .setHelpText("Two quick questions about your background in this topic.");
      removed.push('(renamed section "About you" to "Before you started")');
    }
  });

  form.setDescription(form.getDescription().replace(
    "This survey asks about your experience using the platform. It takes about 10 minutes.",
    "This survey is for final-year Electronics & Communication Engineering students. " +
    "It asks about your experience using the platform and takes about 10 minutes."
  ));

  Logger.log(removed.length ? "Done:\n- " + removed.join("\n- ") : "Nothing to change: the questions were already removed.");
}
