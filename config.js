// Fill these in before the page goes live. Anything left empty is hidden on
// the page, so no placeholder text ever reaches a student.
window.WORKSHOP = {
  // When the workshop starts, with the +05:30 offset for IST,
  // e.g. "2026-12-23T18:00:00+05:30". The date and time shown on the page and
  // the "hours left to register" countdown both come from this.
  workshopStart: "2026-12-23T19:30:00+05:30",

  // When registration really closes. Leave empty to close it when the workshop
  // starts. After this moment the forms switch to "Registration closed".
  registrationCloses: "",

  // First day of JEE Main January, as YYYY-MM-DD. Drives the "days to JEE Main" count.
  examDate: "",

  // Real seat limit, e.g. 500. Leave 0 if there is no cap.
  seats: 0,

  // Answer to "Will there be a recording?". Leave empty to hide the question.
  recordingAnswer: "",

  // URL that receives sign-ups as a JSON POST: { name, phone, source }.
  // While this is empty the form validates but does not send anything.
  formEndpoint: ""
};
