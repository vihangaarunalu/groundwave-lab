/**
 * Groundwave Propagation Lab: student feedback survey (Google Forms)
 *
 * Creates the Google Form, a linked response spreadsheet, and shares both
 * with the supervisor so she can read every answer and comment.
 *
 * HOW TO USE (once)
 * 1. Sign in to Google with the account that should OWN the survey.
 * 2. Go to https://script.google.com and click "New project".
 * 3. Delete the sample code, paste this whole file, and click Save.
 * 4. Put your supervisor's Google email address(es) in SUPERVISOR_EMAILS below.
 * 5. Choose the function "createFeedbackForm" and click Run.
 *    Approve the permission request (it creates the form and the sheet in your
 *    own Google Drive and shares them with the emails you list).
 * 6. Open "Execution log". It prints two lines to paste into
 *    assets/survey-config.js in the website, plus the edit link.
 *
 * The survey is anonymous: no student names or email addresses are collected.
 */

/* Google accounts that may read the responses (and edit the form). */
var SUPERVISOR_EMAILS = [
  // "supervisor@ou.ac.lk",
];

function createFeedbackForm() {
  var LAB_URL = 'https://groundwave-lab.pages.dev';
  var AGREE5 = ['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree'];

  var form = FormApp.create('Groundwave Propagation Lab – Student Feedback Survey');
  form.setDescription(
    'Thank you for trying the Groundwave Propagation Lab (' + LAB_URL + '), a browser-based ' +
    'learning environment for radio-wave propagation developed at The Open University of Sri Lanka.\n\n' +
    'This survey asks about your experience using the platform. It takes about 10 minutes. ' +
    'It is anonymous: we do not collect your name or email address. Your answers will be used ' +
    'only to improve the platform and, in summarised form, in academic research on engineering education.\n\n' +
    'Participation is voluntary and you can stop at any time.'
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage('Thank you! Your feedback helps us improve the Groundwave Propagation Lab.');

  // ---------- Section 1: consent ----------
  var consent = form.addMultipleChoiceItem()
    .setTitle('Do you agree to take part in this survey?')
    .setHelpText('Your responses are anonymous and will be reported only in summarised form.')
    .setRequired(true);

  // ---------- Section 2: about you ----------
  var pAbout = form.addPageBreakItem().setTitle('About you')
    .setHelpText('These questions help us understand who is using the platform.');

  consent.setChoices([
    consent.createChoice('Yes, I agree to take part', pAbout),
    consent.createChoice('No, I do not wish to take part', FormApp.PageNavigationType.SUBMIT)
  ]);

  form.addMultipleChoiceItem()
    .setTitle('Your study programme')
    .setChoiceValues(['BSc Engineering (Electronics & Communication)', 'BSc Engineering (other field)',
                      'BTech / Diploma', 'Postgraduate'])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Year / level of study')
    .setChoiceValues(['Level 3', 'Level 4', 'Level 5', 'Level 6', 'Postgraduate'])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Have you studied radio-wave propagation before (e.g. in a course module)?')
    .setChoiceValues(['Yes, in a full module', 'Yes, briefly', 'No'])
    .setRequired(true);

  form.addScaleItem()
    .setTitle('Before using the platform, how confident were you about radio-wave propagation concepts?')
    .setBounds(1, 5).setLabels('Not confident at all', 'Very confident')
    .setRequired(true);

  // ---------- Section 3: how you used it ----------
  form.addPageBreakItem().setTitle('How you used the platform');

  form.addMultipleChoiceItem()
    .setTitle('About how long did you use the platform in total?')
    .setChoiceValues(['Less than 15 minutes', '15–30 minutes', '30–60 minutes', '1–2 hours', 'More than 2 hours'])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('Which device(s) did you use?')
    .setChoiceValues(['Laptop / desktop computer', 'Tablet', 'Mobile phone'])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('Which parts of the platform did you use? (tick all that apply)')
    .setChoiceValues([
      'Lab (signal reach)',
      'Animation (what the wave does)',
      'Coverage map',
      'Terrain profile',
      'Cellular',
      'Digital Shadow (prototype with sample data)',
      'Models & equations (step-by-step calculation, equation editor)',
      'Learn (17 lessons)',
      'Experiments (virtual experiments)',
      'Quiz'
    ])
    .setRequired(true);

  // ---------- Section 4: usability (System Usability Scale) ----------
  form.addPageBreakItem().setTitle('Ease of use')
    .setHelpText('Please give your immediate reaction to each statement. ' +
                 '(These ten statements are the standard System Usability Scale, SUS.)');

  form.addGridItem()
    .setTitle('Rate each statement about the Groundwave Propagation Lab')
    .setRows([
      '1. I think that I would like to use this platform frequently.',
      '2. I found the platform unnecessarily complex.',
      '3. I thought the platform was easy to use.',
      '4. I think that I would need the support of a technical person to be able to use this platform.',
      '5. I found the various functions in this platform were well integrated.',
      '6. I thought there was too much inconsistency in this platform.',
      '7. I would imagine that most people would learn to use this platform very quickly.',
      '8. I found the platform very cumbersome to use.',
      '9. I felt very confident using the platform.',
      '10. I needed to learn a lot of things before I could get going with this platform.'
    ])
    .setColumns(AGREE5)
    .setRequired(true);

  // ---------- Section 5: learning experience ----------
  form.addPageBreakItem().setTitle('Learning experience');

  form.addGridItem()
    .setTitle('How far do you agree with these statements?')
    .setRows([
      'The platform helped me understand how ground waves and sky waves propagate.',
      'The animations made propagation concepts easier to visualise.',
      'The maps and terrain profiles helped me see how terrain affects the signal.',
      'Changing parameters (frequency, power, distance, ground type) helped me see cause and effect.',
      'The step-by-step calculations helped me connect equations with the results.',
      'The lessons were clear and well organised.',
      'The virtual experiments were useful for learning.',
      'The quiz helped me check my understanding.',
      'The platform made the topic more interesting than lectures or textbooks alone.',
      'I would recommend this platform to other students.'
    ])
    .setColumns(AGREE5)
    .setRequired(true);

  form.addScaleItem()
    .setTitle('After using the platform, how confident are you about radio-wave propagation concepts?')
    .setBounds(1, 5).setLabels('Not confident at all', 'Very confident')
    .setRequired(true);

  // ---------- Section 6: features ----------
  form.addPageBreakItem().setTitle('Rating the features')
    .setHelpText('Choose "Did not use" for any part you did not try.');

  form.addGridItem()
    .setTitle('How useful was each part for your learning?')
    .setRows(['Lab (signal reach)', 'Animation', 'Coverage map', 'Terrain profile', 'Cellular',
              'Digital Shadow (prototype)', 'Models & equations', 'Learn (lessons)', 'Experiments', 'Quiz'])
    .setColumns(['Did not use', 'Not useful', 'Slightly useful', 'Useful', 'Very useful'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Which ONE part did you find most useful?')
    .setChoiceValues(['Lab', 'Animation', 'Coverage map', 'Terrain profile', 'Cellular', 'Digital Shadow',
                      'Models & equations', 'Learn', 'Experiments', 'Quiz'])
    .setRequired(false);

  // ---------- Section 7: comparing prediction with observation ----------
  form.addPageBreakItem().setTitle('Comparing predictions with observations')
    .setHelpText('The Digital Shadow tab is a prototype. It currently uses sample (simulated) readings, ' +
                 'not live measurements. Answer only if you tried it; otherwise skip this page.');

  form.addGridItem()
    .setTitle('If you tried the Digital Shadow, how far do you agree?')
    .setRows([
      'Comparing model predictions with readings helped me see where a model can be wrong.',
      'Seeing the prediction error on a map was easy to understand.',
      'I would like to use real measured data in future learning activities.'
    ])
    .setColumns(AGREE5)
    .setRequired(false);

  // ---------- Section 8: technical issues ----------
  form.addPageBreakItem().setTitle('Technical issues');

  form.addMultipleChoiceItem()
    .setTitle('Did you have any technical problems (slow loading, errors, layout problems)?')
    .setChoiceValues(['No problems', 'Minor problems', 'Serious problems'])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('If you had problems, please describe them (what you were doing, which device/browser).')
    .setRequired(false);

  // ---------- Section 9: overall and open comments ----------
  form.addPageBreakItem().setTitle('Overall');

  form.addScaleItem()
    .setTitle('Overall, how satisfied are you with the Groundwave Propagation Lab?')
    .setBounds(1, 5).setLabels('Very dissatisfied', 'Very satisfied')
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('What did you like most about the platform?')
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('What should we improve or add?')
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Any other comments?')
    .setRequired(false);

  // ---------- Linked response spreadsheet ----------
  var ss = SpreadsheetApp.create('Groundwave Propagation Lab – Feedback Responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // ---------- Share with the supervisor ----------
  SUPERVISOR_EMAILS.forEach(function (email) {
    email = String(email).trim();
    if (!email) return;
    form.addEditor(email);   // can open the Responses tab and change questions
    ss.addEditor(email);     // can open the response spreadsheet
  });

  var responses = 'https://docs.google.com/forms/d/' + form.getId() + '/edit#responses';
  Logger.log('--- Paste these two lines into assets/survey-config.js ---');
  Logger.log('  formUrl: "' + form.getPublishedUrl() + '",');
  Logger.log('  responsesUrl: "' + responses + '"');
  Logger.log('--- Other links ---');
  Logger.log('Edit the form:          ' + form.getEditUrl());
  Logger.log('Responses spreadsheet:  ' + ss.getUrl());
  Logger.log('Shared with:            ' + (SUPERVISOR_EMAILS.join(', ') || '(nobody yet: add emails to SUPERVISOR_EMAILS, or use Share in Google Forms)'));
}
