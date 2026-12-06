# ClickSkip 🚀

**A Chrome extension that automatically skips sponsored segments on YouTube and uses Machine Learning to detect clickbait titles.**

ClickSkip is a browser extension designed to improve the YouTube viewing experience through automatic sponsor skipping and ML-powered clickbait detection.

## ✨ Features

- **Automatic Sponsor Skipping:** Detects and skips sponsored segments during video playback.
- **SponsorBlock Integration:** Fetches community-submitted sponsor timestamps using the SponsorBlock API.
- **ML-Based Clickbait Detection:** Uses a Logistic Regression classifier to estimate the probability that a YouTube video title is clickbait.
- **TF-IDF Text Vectorization:** Converts video titles into numerical features for classification.
- **Colour-Coded Predictions:** Displays clickbait probabilities beneath YouTube video titles using colour-coded indicators.
- **YouTube SPA Navigation Support:** Detects title changes when navigating between videos without refreshing the page.

## 🧠 Machine Learning

ClickSkip uses a Logistic Regression model trained on the YTClickbait21K dataset.

**Model pipeline:**
1. Title preprocessing and cleaning.
2. TF-IDF vectorization.
3. Logistic Regression classification.
4. Probability estimation using `predict_proba()`.

**Model performance:**

- Test accuracy: **88.85%**
- Training/test split: 80/20
- Evaluation metrics: Accuracy, precision, recall and F1-score.

The trained model is exported from Python and integrated into the Chrome extension using JavaScript.

## 🛠️ Built With

- JavaScript
- Python
- Pandas
- Scikit-learn
- TF-IDF
- Logistic Regression
- Chrome Extension APIs (Manifest V3)
- HTML/CSS
- SponsorBlock API

## 📁 Project Structure

```text
ClickSkip/
├── manifest.json
├── background.js
├── sponserskip.js
├── clickbait.js
├── clickskip_model.json
├── styles.css
└── ml/
    ├── inspect_data.py
    └── Final_data.csv
```

## ⚙️ Installation

ClickSkip can be installed locally using Chrome Developer Mode.

1. Clone this repository:

   `git clone https://github.com/nileshfr/ClickSkip.git`

2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the cloned `ClickSkip` folder.

The extension should now be loaded in Chrome.

## 🔌 APIs and Dataset

- [SponsorBlock API](https://wiki.sponsor.ajay.app/w/API_Docs) – Retrieves community-submitted sponsor segments.
- [YTClickbait21K Dataset](https://figshare.com/articles/dataset/_b_A_Human-Annotated_Multimodal_Dataset_for_YouTube_Clickbait_Detection_Across_Diverse_Channels_and_Content_Categories_b_/31891576) – Used to train the clickbait classification model.

## 🗺️ Roadmap

- [x] Initial Chrome extension setup
- [x] SponsorBlock API integration
- [x] Automatic sponsor segment skipping
- [x] YouTube single-page navigation support
- [x] ML-based clickbait detection
- [x] TF-IDF and Logistic Regression integration
- [x] Probability-based clickbait scoring
- [ ] Extension popup and settings
- [ ] Further model evaluation and improvements

## 🤝 Contributing

Suggestions and contributions are welcome!

## 📄 License

License not yet selected.

## 📄 License

License not yet selected.
