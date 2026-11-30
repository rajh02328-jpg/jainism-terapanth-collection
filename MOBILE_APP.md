# Mobile installable app

The mobile PWA entry point is `mobile-app.html`. It opens the provided collection page in a full-screen, responsive app shell. Its manifest and service worker enable installation and offline access to the shell and the collection HTML after the first successful online visit. YouTube videos still require an internet connection.

## Publish and install

GitHub Pages is enabled for this repository. Once the `main` branch update is published, open:

`https://rajh02328-jpg.github.io/jainism-terapanth-collection/mobile-app.html`

On Android, open that link in Chrome and choose **Install app** or **Add to Home screen**. On iPhone/iPad, open it in Safari, tap **Share**, then **Add to Home Screen**. Installation requires HTTPS and may take a short time after a commit while Pages deploys.
