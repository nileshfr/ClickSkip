
let sponsorSkipEnabled = true;
let preferenceLoaded = false;
let intervalId = null;
let requestCounter = 0;

// Build the SponsorBlock API URL
function loadVideo() {
    const url = new URL(window.location.href);
    const videoId = url.searchParams.get("v");

    if (!videoId) return null;

    const sponsorUrl = new URL(
        "https://sponsor.ajay.app/api/skipSegments"
    );

    sponsorUrl.searchParams.set("videoID", videoId);
    sponsorUrl.searchParams.set("category", "sponsor");

    return sponsorUrl;
}

// Fetch sponsor segments
async function getSponsorSegments(sponsorUrl) {
    try {
        const response = await fetch(sponsorUrl);

        // Video has no submitted sponsor segments
        if (response.status === 404) {
            return [];
        }

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        console.error("SponsorBlock API error:", error);
        return null;
    }
}

// Stop the currently running skipping interval
function stopSkipping() {
    clearInterval(intervalId);
    intervalId = null;
}

// Start checking whether the video is inside a sponsor segment
function startSkipping(video, segments) {
    stopSkipping();

    intervalId = setInterval(() => {
        skipper(video, segments);
    }, 1000);
}

// Skip sponsor segments
function skipper(video, segments) {
    if (!video || video.paused || video.ended) return;

    for (const item of segments) {
        const [start, end] = item.segment;

        if (
            video.currentTime >= start &&
            video.currentTime < end
        ) {
            video.currentTime = end;
            break;
        }
    }
}

// Main function
async function main() {
    if (!preferenceLoaded || !sponsorSkipEnabled) return;

    stopSkipping();

    const sponsorUrl = loadVideo();

    if (!sponsorUrl) return;

    const currentRequest = ++requestCounter;
    const currentVideoId = sponsorUrl.searchParams.get("videoID");

    const segments = await getSponsorSegments(sponsorUrl);

    // Ignore outdated or disabled requests
    if (
        !sponsorSkipEnabled ||
        currentRequest !== requestCounter ||
        currentVideoId !== new URL(window.location.href).searchParams.get("v")
    ) {
        return;
    }

    if (!segments || segments.length === 0) return;

    const video = document.querySelector("video");

    if (!video) return;

    startSkipping(video, segments);
}

// Load saved popup preference
function checkSponsorPreference() {
    chrome.storage.local.get(
        { sponsorSkipEnabled: true },
        (settings) => {
            sponsorSkipEnabled = settings.sponsorSkipEnabled;
            preferenceLoaded = true;

            if (sponsorSkipEnabled) {
                main();
            } else {
                stopSkipping();
            }
        }
    );
}

// Listen for popup toggle changes
chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes.sponsorSkipEnabled) return;

    sponsorSkipEnabled = changes.sponsorSkipEnabled.newValue;

    if (sponsorSkipEnabled) {
        main();
    } else {
        // Invalidate pending API requests
        requestCounter++;
        stopSkipping();
    }
});

// Handle YouTube SPA navigation
document.addEventListener("yt-navigate-finish", () => {
    // Invalidate requests for the previous video
    requestCounter++;

    stopSkipping();
    main();
});

// Initialize
checkSponsorPreference();

