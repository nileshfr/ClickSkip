
const clickbaitToggle = document.getElementById("clickbaitToggle");
const sponsorToggle = document.getElementById("sponsorToggle");

// Load saved preferences when popup opens
chrome.storage.local.get(
    {
        clickbaitEnabled: true,
        sponsorSkipEnabled: true
    },
    (settings) => {
        clickbaitToggle.checked = settings.clickbaitEnabled;
        sponsorToggle.checked = settings.sponsorSkipEnabled;
    }
);

// Save clickbait preference whenever it changes
clickbaitToggle.addEventListener("change", () => {
    chrome.storage.local.set({
        clickbaitEnabled: clickbaitToggle.checked
    });
});

// Save sponsor skipping preference whenever it changes
sponsorToggle.addEventListener("change", () => {
    chrome.storage.local.set({
        sponsorSkipEnabled: sponsorToggle.checked
    });
});
