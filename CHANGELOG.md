# Changelog

All notable changes to this project are listed here.

This project follows [Semantic Versioning](https://semver.org/):
**MAJOR.MINOR.PATCH**, where PATCH is a small fix, MINOR is a new feature and MAJOR is a big change.
Versions below 1.0.0 are pre-release; v1.0.0 is the public launch on GitHub Pages.

## [Unreleased]

Work in progress that is not tagged yet. Move these items into a new version section when you release.

### Added
-

### Changed
-

### Fixed
-

## [v0.1.0] - 2026-12-08

First tagged version: initial site structure.

### Added
- Project structure with separate `frontend/` and `backend/` folders
- Shared navbar on every page, with a dropdown menu on the left and the site title centered
- Shared footer on every page, with profile links and copyright
- Home, About and Contact pages, plus `_template.html` for new pages
- Shared stylesheet (`frontend/assets/css/style.css`)
- Profile links stored in one file (`frontend/assets/js/links.js`) and filled in automatically
- Profile photo (`frontend/assets/img/me.png`)
- `README.md` with the project overview, structure and setup steps
- `.gitignore` to keep secrets, editor settings and system files out of GitHub
- `backend/` placeholder with `.env.example` for a future API and database
- GitHub Actions workflow to publish `frontend/` to GitHub Pages (inactive until the repository is public)

### Known issues
- The Email link (`mailto:`) does not open an email app on some computers; this depends on each visitor's default email settings
- The browser shows a missing favicon error in the Console (no site icon yet)

[Unreleased]: https://github.com/Masontcrowe/MasonsPortfolio/compare/v0.1.0...HEAD
[v0.1.0]: https://github.com/Masontcrowe/MasonsPortfolio/releases/tag/v0.1.0
