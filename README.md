# JEE workshop landing page

Landing page for NIAT's free 1-hour live JEE Mains strategy workshop for Class 12 students.

Plain HTML, CSS and JavaScript. No build step: open `index.html`, or host the folder on any static host (GitHub Pages, Netlify, Vercel).

## Before going live

Everything that changes per workshop lives in `config.js`:

| Setting | What it does |
|---|---|
| `workshopStart` | Workshop start with the IST offset. Sets the date and time on the page and the live countdown to the close of registration |
| `registrationCloses` | When registration really closes. Empty means it closes when the workshop starts |
| `examDate` | Drives the "days to JEE Mains" count |
| `seats` | Real seat limit. Leave `0` if there is no cap |
| `recordingAnswer` | Answer to "Will there be a recording?" |
| `googleForm` | The Google Form that stores registrations: its response URL, the entry ID of each question and the slot text |

Anything left empty is hidden on the page. The countdown is real: when it reaches zero the forms switch to "Registration closed". ## How registration works

Every "Reserve my free seat" button opens `register.html`. That page asks the same eight questions as the Google Form, checks them with the same rules, and posts the answers straight into the form, so responses appear in the form's sheet. The student never leaves the site.

If you change a question or the slot option in the Google Form, update `googleForm` in `config.js` and the matching field in `register.html`, or new responses will be rejected by Google without any error on the page.

## To replace

- `assets/hero.png`, `assets/mentors.png`, `assets/agenda*.png`, `assets/faq.png` were cut from design screenshots and are low resolution. Replace them with the original files under the same names.
- The scorecard in the "Stuck at the same mock score?" section is an illustrative example and is labelled as one.
