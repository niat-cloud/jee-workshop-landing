// Fill these in before the page goes live. Anything left empty is hidden on
// the page, so no placeholder text ever reaches a student.
window.WORKSHOP = {
  // When the workshop starts, with the +05:30 offset for IST,
  // e.g. "2026-12-23T18:00:00+05:30". The date and time shown on the page and
  // the live countdown both come from this.
  workshopStart: "2026-12-24T19:30:00+05:30",

  // When registration really closes. Leave empty to close it when the workshop
  // starts. After this moment the forms switch to "Registration closed".
  registrationCloses: "",

  // First day of JEE Mains, as YYYY-MM-DD. Drives the "days to JEE Mains" count.
  examDate: "",

  // Real seat limit, e.g. 500. Leave 0 if there is no cap.
  seats: 0,

  // Answer to "Will there be a recording?". Leave empty to hide the question.
  recordingAnswer: "",

  // Answer to "What if I can't attend live?". Leave empty to hide the question.
  cantAttendAnswer: "",

  // Where the session happens, e.g. "Zoom" or "YouTube Live".
  // Leave empty to show "Live online".
  platform: "",

  // The mentor. Fill in real details only. With the name empty, the profile
  // card is hidden and the section shows its general copy.
  speaker: {
    name: "",    // e.g. "Full Name"
    iit: "",     // e.g. "IIT Bombay"
    branch: "",  // e.g. "Computer Science"
    rank: "",    // e.g. "AIR 312, JEE Advanced 2019"
    role: "",    // e.g. "Software Engineer at ..."
    photo: ""    // e.g. "assets/speaker.jpg"
  },

  // Footer contact and social links. Empty ones are hidden.
  // whatsapp: digits only with country code, e.g. "919876543210".
  contact: { whatsapp: "", email: "", instagram: "", youtube: "", linkedin: "" },

  // The Google Form that stores registrations. register.html posts straight
  // into it, so every sign-up lands in the form's responses sheet.
  // If a question is added, removed or reworded in the form, update this block:
  // each number is that question's entry ID in the form.
  googleForm: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLSeyYIf_3dbVTxrROOLPwba2ZJSTZGiccp37IwDN4yQ5Lkcr0w/formResponse",
    fields: {
      name: "entry.851140833",
      phone: "entry.352678481",
      college: "entry.459122560",
      city: "entry.1661405601",
      address: "entry.1694144977",
      standard: "entry.966130918",
      stream: "entry.625506671",
      slot: "entry.1817609199"
    },
    // Must match the "Available Slot" option in the form exactly.
    // The form still offers only "23 Dec, 7:30 PM". Change this line only after
    // the option in the Google Form itself is renamed, or sign-ups stop saving.
    slot: "23 Dec, 7:30 PM"
  }
};
