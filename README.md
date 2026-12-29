# TAB-OPTIMIZER

An offline-first, bilingual (French/English) production-support progressive web app for recording tablet compression parameters and quality checks. It is designed for Android phones and tablets and includes a PTK PR-2000 machine profile.

## Run locally

Open `index.html` in a browser for basic use. For installability and offline caching, serve the folder over HTTPS or localhost:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`. On Android, publish the static files to an HTTPS host such as GitHub Pages, open the site in Chrome, and choose **Install app** or **Add to Home screen**. The first visit requires a connection to cache the app shell; saved records remain on that device.

## Publish with GitHub Pages

The repository includes a GitHub Actions workflow that publishes the static app when changes are pushed to `main`. Enable **Settings → Pages → Build and deployment → Source: GitHub Actions** once. The expected site URL is `https://sabriimanai.github.io/Agel-cps/`.

## V1 features

- French and English UI.
- Product, lot, tooling, and recorded press parameters.
- Separate user-entered validated product ranges and measured results.
- Simple out-of-range diagnostics with possible causes and actions to evaluate.
- Local lot history and CSV export.
- Installable PWA with an offline service-worker cache.

## Safety and data

This is a prototype for training and investigation, not validated GMP software and not a press-control system. It does not calculate or recommend compression pressure or machine setpoints. Enter product limits only from approved, validated documentation. Investigate any suggested causes or actions under applicable procedures and authorization.

All records are stored in the browser's local storage on the device. They are not synchronized or encrypted and can be lost if browser data is cleared. Export records regularly and follow site data-handling requirements. Do not enter confidential product or patient information.
