# Arafat Hossain — Personal Portfolio

A responsive, single-page portfolio built with plain HTML, CSS, and JavaScript. It has no build step and is ready for GitHub Pages.

## 1. Personalize the content

Open **`site-data.js`** and edit `window.PORTFOLIO_DATA`:

- `headline`, `intro`, `aboutLead`, and `about`: your own introduction.
- `role` and `location`: your preferred professional title and location (optional).
- `email`: your public contact email (optional).
- `skills`: an array of your real skills/technologies.
- `projects`: add project objects with `title`, `description`, `tags`, `link`, and `code`.
- `experience` and `education`: add your actual timeline entries.
- `facts`: optional short profile details.
- `resume`: optional path or URL to your résumé PDF.

Example project:

```js
{
  number: "01",
  title: "Weather Dashboard",
  description: "A responsive weather app that displays current conditions and forecasts.",
  tags: ["HTML", "CSS", "JavaScript", "API"],
  link: "https://your-live-demo.example",
  code: "https://github.com/your-username/weather-dashboard"
}
```

Only publish claims, links, and personal details that are accurate. The LinkedIn URL is already set to the profile link you provided.

## 2. Preview locally

Open `index.html` in a browser. For a local server, run this in the project folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## 3. Publish with GitHub Pages

1. Create a new GitHub repository. For a personal site, you can name it `YOUR-GITHUB-USERNAME.github.io`; otherwise use any repository name.
2. Upload **all files and folders** from this project to the repository's root. Make sure `index.html` is in the root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch **`main`** and folder **`/(root)`**, then save.
6. Wait for the Pages deployment to complete. GitHub will show the published URL in the Pages settings.

Official guide: https://docs.github.com/en/pages/quickstart

## Project files

```text
arafat-portfolio/
├── index.html
├── styles.css
├── script.js
├── site-data.js
├── .nojekyll
├── README.md
└── assets/
    └── favicon.svg
```
