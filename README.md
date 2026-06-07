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
- `config.js`
- `script.js`
- `assets/`

## Editing Content

Most editable content now lives in `config.js`.

- Basic English/Hungarian site copy: `APP_CONFIG.copy`
- Brand text: `APP_CONFIG.brand`
- Intro image: `APP_CONFIG.introImage`
- Joke score options: `APP_CONFIG.scoreOptions`
- Visit/review categories: `APP_CONFIG.visitTypes`
- Future form questions: `APP_CONFIG.formQuestions`
- GIF picker settings: `APP_CONFIG.gifPicker`
- Dummy review cards: `APP_CONFIG.dummyReviews`

The current joke scales are:

- `1-17`
- `0.6-7`
- `69-420`

The GIF field is represented as a required picker in `APP_CONFIG.formQuestions`; selected GIFs
still submit as a URL behind the scenes.

The GIF picker works with curated GIFs immediately. For searchable GIFs, create a free GIPHY
developer API key and put it here:

```js
gifPicker: {
  provider: "giphy",
  apiKey: "PASTE_GIPHY_API_KEY_HERE",
}
```

## Google Sheets Backend Plan

Create a Google Sheet with one tab named `Reviews`.

Recommended columns:

- `id`
- `created_at`
- `source_language`
- `status`
- `guest_name`
- `visit_type`
- `score`
- `review_original`
- `review_en`
- `review_hu`
- `gif_url`

Recommended flow:

- The site submits to a Google Apps Script web app.
- Apps Script writes the review into the `Reviews` sheet.
- Apps Script uses Google translation to fill `review_en` and `review_hu`.
- The site fetches approved rows every 15 seconds.
- For the first version, keep GIFs as pasted URLs.

The starter Apps Script backend lives in `google-apps-script/Code.gs`.

After editing Apps Script, always create a new deployment version:

1. Open the Apps Script project.
2. Replace the code with `google-apps-script/Code.gs`.
3. Click `Deploy` -> `Manage deployments`.
4. Edit the web app deployment.
5. Choose `New version`.
6. Keep access public enough for guests to submit.
7. Deploy.
8. Keep the `/exec` URL in `config.js`.

## Notes

- GitHub Pages is static hosting only.
- The future review form/backend should still live in `Google Apps Script + Google Sheets`.
- If you later buy a custom domain, you can connect it in `Settings` -> `Pages`.
