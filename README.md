# JEE workshop landing page

Landing page for NIAT's free 2-hour live JEE Main January strategy workshop for Class 12 students.

Plain HTML, CSS and JavaScript. No build step: open `index.html`, or host the folder on any static host (GitHub Pages, Netlify, Vercel).

## Before going live

Everything that changes per workshop lives in `config.js`:

| Setting | What it does |
|---|---|
| `workshopStart` | Workshop start with the IST offset. Sets the date and time on the page and the "hours left to register" countdown |
| `registrationCloses` | When registration really closes. Empty means it closes when the workshop starts |
| `examDate` | Drives the "days to JEE Main January" count |
| `seats` | Real seat limit. Leave `0` if there is no cap |
| `recordingAnswer` | Answer to "Will there be a recording?" |
| `formEndpoint` | URL that receives sign-ups as a JSON POST `{ name, phone, source }` |

Anything left empty is hidden on the page. The countdown is real: when it reaches zero the forms switch to "Registration closed". Until `formEndpoint` is set, the form validates input but sends nothing and tells the student sign-ups are not open yet.

## To replace

- `assets/hero.png`, `assets/mentors.png`, `assets/agenda*.png`, `assets/faq.png` were cut from design screenshots and are low resolution. Replace them with the original files under the same names.
- The scorecard in the "Stuck at the same mock score?" section is an illustrative example and is labelled as one.
