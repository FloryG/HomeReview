# Gal-Omoragbon Rezidencia

Mobile-first static site for your joke guest review page.

## GitHub Pages Setup

1. Push this repository to GitHub.
2. If you are using `GitHub Free`, make sure the repository is `public`.
3. On GitHub, open the repository and go to `Settings` -> `Pages`.
4. Under `Build and deployment`, choose `Source: GitHub Actions`.
5. Open the `Actions` tab and allow workflows if GitHub asks.
6. Push any new commit to `main`.
7. Wait for the `Deploy GitHub Pages` workflow to finish.
8. Back in `Settings` -> `Pages`, click `Visit site`.

## What This Workflow Does

- Runs on every push to `main`
- Copies only the website files into a deployable `dist/` folder
- Publishes the site to GitHub Pages

## Current Site Files

- `index.html`
- `styles.css`
- `script.js`
- `assets/`

## Notes

- GitHub Pages is static hosting only.
- The future review form/backend should still live in `Google Apps Script + Google Sheets`.
- If you later buy a custom domain, you can connect it in `Settings` -> `Pages`.
