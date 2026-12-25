# A Little Something for Sosie ✨

A small, interactive birthday experience made for Esosa.

## Run locally

Open `index.html` in a browser, or serve the folder with a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Open the repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then save.
4. Wait for GitHub Pages to publish the site.

## Photos

All photos are stored locally in `assets/images/`. The six photoshoot images appear in the gallery. The separately labelled `childhood picture.jpg` is featured in its own throwback slide.

## Features

- Nine full-screen slides with transitions, progress, Back and Next controls.
- Keyboard navigation and mobile swipe gestures.
- Tap-to-expand photo gallery.
- Hidden birthday notes and interactive candles.
- Optional, original ambient tones generated in the browser (no external audio stream).
- Responsive layout and reduced-motion support.

The soundtrack is opt-in: tap **Sound off** in the top-right corner to turn it on. Browsers require a user gesture before audio can play.
