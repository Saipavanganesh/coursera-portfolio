# Personal portfolio

A static portfolio for Mallampalli Sai Pavan Ganesh, Full Stack Developer and Assistant Professor. Built for the Microsoft Introduction to Web Development final project on Coursera.

## Technologies

HTML5, CSS3, vanilla JavaScript, and original local SVG illustrations. The site needs no package installation, build step, or backend.

## Features

- Responsive navigation with a mobile menu that closes on link selection or Escape.
- About and skills sections covering software development and technical education.
- Three illustrative project concepts with category filters.
- A demo contact form with browser-side validation and field-specific errors. It sends no messages.
- Keyboard navigation, visible focus, a skip link, reduced-motion support, and a back-to-top link.

## Run locally

Open `portfolio/index.html` in a browser. To serve it over HTTP with Python installed, run `python -m http.server 8000` from the repository root and open [the local portfolio](http://localhost:8000/portfolio/).

## Deploy on GitHub Pages

1. After reviewing the files, commit and push the `portfolio/` folder to the branch you want to publish.
2. In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select the publishing branch and **/ (root)**, then save.
3. Once Pages publishes, open the URL displayed in Settings and append `portfolio/`, for example `https://USERNAME.github.io/REPOSITORY/portfolio/`. Substitute the GitHub account and repository names.

The stylesheet, script, and images use relative paths so the page works from a GitHub Pages project subdirectory.

## Coursera rubric checklist

- [x] **HTML structure · 5 points** — Semantic header, navigation, main, sections, articles, and footer.
- [x] **HTML accessibility · 3 points** — Descriptive image alternatives, associated labels, keyboard controls, visible focus, and accessible form and filter feedback.
- [x] **Consistent CSS styling · 5 points** — Shared navy theme, cyan accents, typography, spacing, buttons, and cards.
- [x] **JavaScript interactivity · 5 points** — Mobile menu, project filters, form validation, and back-to-top focus handling.
- [x] **Responsive CSS · 2 points** — Grid, Flexbox, fluid sizing, and layout breakpoints for phone, tablet, and desktop.

See [GitHub Pages publishing source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
