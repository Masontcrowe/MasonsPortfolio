# Mason Crowe – Portfolio Website

My personal portfolio website, built from scratch with plain HTML, CSS and JavaScript (no frameworks). It shows my background, skills and projects in data analytics and software development.

## Live Site

Coming soon on GitHub Pages: `https://your-username.github.io`

## About Me

I'm a Data Analytics Manager in Internal Audit, working with SQL, SSRS and Python. I'm also studying for a bachelor's degree in Software Development. I'm open to collaboration and freelance work on data applications.

## Built With

- HTML5
- CSS3 (Flexbox and Grid, shared stylesheet)
- JavaScript (shared navbar, footer and profile links)

## Project Structure

```
├── frontend/              The website (published to GitHub Pages)
│   ├── index.html         Home page
│   ├── about.html         About me
│   ├── contact.html       Contact page
│   ├── _template.html     Starting point for new pages
│   ├── css/style.css      All site styling
│   ├── js/layout.js       Shared navbar and footer
│   ├── js/links.js        Profile links (LinkedIn, GitHub, email)
│   └── images/            Photos and icons
├── backend/               Future API and database (not built yet)
├── .github/workflows/     Publishes frontend/ to GitHub Pages
├── .gitignore
└── README.md
```

## How It Works

- **Shared navbar and footer:** `js/layout.js` builds the same header and footer on every page, so menu changes are made in one place.
- **Profile links:** `js/links.js` stores my links once. Any link written as `<a data-link="linkedin">` is filled in automatically.
- **Shared styling:** every page uses `css/style.css`.

## Run It Locally

1. Clone the repository:
   ```
   git clone https://github.com/your-username/your-repo-name.git
   ```
2. Open the folder in VS Code.
3. Right-click `frontend/index.html` and choose **Open with Live Server**, or just double-click it.

## Add a New Page

1. Copy `frontend/_template.html` and rename it (for example, `projects.html`).
2. Add the page to the `MENU` list in `frontend/js/layout.js`:
   ```js
   { label: "Projects", href: "projects.html" },
   ```

## Contact

- LinkedIn: [your profile](https://www.linkedin.com/in/your-name)
- GitHub: [your-username](https://github.com/your-username)
- Email: masontcrowe@gmail.com

## License

© 2026 Mason Crowe. All rights reserved.
