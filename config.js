// Fill these in before the page goes live. Anything left empty is hidden on
// the page, so no placeholder text ever reaches a student.
window.WORKSHOP = {
  // First day of JEE Main January, as YYYY-MM-DD. Drives the "days to JEE Main" count.
  examDate: "",

  // Shown in the hero and the closing band, e.g. "Sat, 2 Jan" and "6:00 PM".
  workshopDate: "",
  workshopTime: "",

  // Last day to register, e.g. "1 Jan". Leave empty if registration stays open.
  closingDate: "",

  // Real seat limit, e.g. 500. Leave 0 if there is no cap.
  seats: 0,

  // Answer to "Will there be a recording?". Leave empty to hide the question.
  recordingAnswer: "",

  // URL that receives sign-ups as a JSON POST: { name, phone, source }.
  // While this is empty the form validates but does not send anything.
  formEndpoint: ""
};
