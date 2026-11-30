# ClickSkip 🚀

**A Chrome extension that skips sponsored segments on YouTube and aims to identify clickbait titles.**

ClickSkip is a browser extension built to improve the YouTube viewing experience by automatically detecting and skipping sponsored segments using the SponsorBlock API.

## ✨ Features

- **Automatic Sponsor Skipping:** Detects sponsor segments and skips them during playback.
- **SponsorBlock Integration:** Fetches community-submitted sponsor timestamps using the SponsorBlock API.
- **Clickbait Detection (Planned):** Aims to analyze YouTube video titles and display a clickbait score.

## 🛠️ Built With

- JavaScript
- Chrome Extension APIs (Manifest V3)
- HTML/CSS
- SponsorBlock API

## 📁 Project Structure

```text
ClickSkip/
├── manifest.json
├── background.js
├── content.js
└── styles.css
```

## ⚙️ Installation

ClickSkip is currently under development and can be installed locally using Chrome's Developer Mode.

1. Clone this repository:

   ```bash
   git clone https://github.com/nileshfr/ClickSkip.git
   ```

2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the cloned `ClickSkip` folder.

The extension should now be loaded in Chrome.

## 🔌 API

ClickSkip uses the [SponsorBlock API](https://wiki.sponsor.ajay.app/w/API_Docs) to retrieve community-submitted sponsor segments.

## 🗺️ Roadmap

- [x] Initial Chrome extension setup
- [x] SponsorBlock API integration
- [x] Automatic sponsor segment skipping
- [ ] Handle YouTube's single-page navigation
- [ ] Improve video loading and error handling
- [ ] Clickbait detection and scoring
- [ ] Extension popup and settings
- [ ] Testing and performance improvements

## 🤝 Contributing

This project is currently under active development. Suggestions and contributions are welcome!

## 📄 License

License not yet selected.
