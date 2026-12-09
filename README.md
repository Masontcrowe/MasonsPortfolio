# Mason Crowe – Portfolio Website

My personal portfolio website, built from scratch with plain HTML, CSS and JavaScript (no frameworks). It shows my background, skills and projects in data analytics and software development.

## Live Site

Coming soon on GitHub Pages: `https://masontcrowe.github.io/MasonsPortfolio/`

## About Me

I'm a Data Analytics Manager in Internal Audit, working with SQL, SSRS and Python. I'm also studying for a bachelor's degree in Software Development. I'm open to collaboration and freelance work on data applications.

## Built With

- HTML5
- CSS3 (Flexbox and Grid, shared stylesheet)
- JavaScript (shared navbar, footer and profile links)

## Project Structure

```
├── frontend/                  The website (published to GitHub Pages)
│   ├── index.html             Home page
│   ├── about.html             About me
│   ├── contact.html           Contact page
│   ├── _template.html         Starting point for new pages
│   └── assets/
│       ├── css/style.css      All site styling
│       ├── img/               Photos and icons
│       └── js/
│           ├── layout.js      Shared navbar and footer
│           └── links.js       Profile links (LinkedIn, GitHub, email)
├── backend/                   Future API and database (not built yet)
├── .github/workflows/         Publishes frontend/ to GitHub Pages
├── .gitignore
└── [README.md](coworker-file://0ed355c6-e6aa-5eab-9db4-180e78af4a83/README.md)
```

## How It Works

- **Shared navbar and footer:** `frontend/assets/js/layout.js` builds the same header and footer on every page, so menu changes are made in one place.
- **Profile links:** `frontend/assets/js/links.js` stores my links once. Any link written as `<a data-link="linkedin">` is filled in automatically.
- **Shared styling:** every page uses `frontend/assets/css/style.css`.

## Run It Locally

1. Clone the repository:
   ```
   git clone https://github.com/Masontcrowe/MasonsPortfolio.git
   ```
2. Open the folder in VS Code.
3. Right-click `frontend/index.html` and choose **Open with Live Server**, or just double-click it.

## Add a New Page

1. Copy `frontend/_template.html` and rename it (for example, `projects.html`).
2. Add the page to the `MENU` list in `frontend/assets/js/layout.js`:
   ```js
   { label: "Projects", href: "projects.html" },
   ```

## Contact

- LinkedIn: [Mason Crowe](https://www.linkedin.com/in/mason-crowe/)
- GitHub: [Masontcrowe](https://github.com/Masontcrowe)
- Email: [Gmail](masontcrowe@gmail.com)

## License

© 2026 Mason Crowe. All rights reserved.