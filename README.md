# John Owens — Student Portfolio

**Student:** John Owens

**Site name:** John Owens | Student Portfolio

**Assignment:** Project Milestone 3 — Accessible & Designed

## Submission links

- **Live GitHub Pages site:** https://jowens2028.github.io/john-owens-portfolio/
- **GitHub repository to submit:** https://github.com/Jowens2028/john-owens-portfolio

## Included files

- `index.html` — Home page
- `projects.html` — Projects / Work page
- `about.html` — About / Contact page
- `styles.css` — Shared responsive styling, color palette, Google Font pairing, and 8px spacing system
- `contact-form.js` — Accessible client-side validation for the practice contact form
- `projects-filter.js` — Keyboard-accessible project filter buttons (DOM interaction)
- `github-profile.js` — Fetches public GitHub profile data and handles loading/errors (API bonus)
- `music-player.js` and `portfolio-ambient.mp3` — Optional looping instrumental on the Home page; playback begins only after the visitor selects Play.
- `learning-it.jpg` — Image used on the Home page
- `manus-routes.json` — Page route manifest
- `SUBMISSION.txt` — Plain-text copy of the student, assignment, and submission information

The three HTML pages share navigation and one consistent color palette. The site was checked at 320px, 768px, and 1200px viewports; no personal email address is published.

## Accessibility fixes

- I adjusted the shared palette to use higher-contrast text and accent colors on light and dark surfaces, and checked key pairs with WebAIM’s Contrast Checker.
- I removed the duplicate brand-to-home link on each page, keeping the visible Home link so there is only one home destination in the header.
- I changed the low-contrast “The process matters” eyebrow on the Projects page to the same dark-teal accent used on light backgrounds.
- I added a labeled About/Contact practice form with a fieldset and legend, helpful field descriptions, and required-field indicators.
- I added client-side validation on form submission with a linked error summary, field-specific messages, and focus directed to the first invalid field.
- I added project filter buttons that show or hide project cards without reloading the page. The buttons work with a keyboard and announce the number of visible projects.
- I added a GitHub profile card that fetches public profile information from GitHub and displays a helpful error with a retry button if the request fails.
- I added a Home-page Play/Pause music button with a live status message; the soundtrack does not autoplay.
- I marked the form as a front-end demo and explain that it does not send or store messages.

## Intentional visual design choices

- **Proximity:** Each project card keeps its title, explanation, and skill tags together so they read as one project.
- **Similarity:** The cards repeat the same spacing, rounded shape, number marker, and tag styling, making the projects feel like one collection.
- The same palette and navigation styling carry across all three pages for a consistent look.

## WAVE results

I checked the Home, Projects / Work, and About / Contact pages with WAVE on November 19, 2026. Each page showed **0 errors, 0 contrast errors, and 0 alerts** (AIM Score: **10/10**). WAVE is an automated check, so this result does not replace manual keyboard and assistive-technology testing.
