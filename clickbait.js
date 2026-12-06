let modelPromise = loadModel();

async function loadModel() {
    const response = await fetch(
        chrome.runtime.getURL("clickskip_model.json")
    );

    if (!response.ok) {
        throw new Error("Could not load clickskip_model.json");
    }

    return await response.json();
}

function tokenizeTitle(title) {
    return title.toLowerCase().match(/[\p{L}\p{N}_]{2,}/gu) || [];
}

function calculateTFIDF(title, model) {
    const tokens = tokenizeTitle(title);
    const counts = {};

    for (const token of tokens) {
        const index = model.vocabulary[token];

        if (index !== undefined) {
            counts[index] = (counts[index] || 0) + 1;
        }
    }

    const vector = {};
    let squaredSum = 0;

    for (const [index, count] of Object.entries(counts)) {
        const weight = count * model.idf[Number(index)];

        vector[index] = weight;
        squaredSum += weight * weight;
    }

    const norm = Math.sqrt(squaredSum);

    if (norm > 0) {
        for (const index in vector) {
            vector[index] /= norm;
        }
    }

    return vector;
}

function predictClickbait(title, model) {
    if (!title || !title.trim()) {
        return null;
    }

    const tfidf = calculateTFIDF(title, model);
    let z = model.intercept;

    for (const [index, value] of Object.entries(tfidf)) {
        z += value * model.coefficients[Number(index)];
    }

    const probability = z >= 0
        ? 1 / (1 + Math.exp(-z))
        : Math.exp(z) / (1 + Math.exp(z));

    return probability * 100;
}

function displayScore(score) {
    const titleElement = document.querySelector(
        "ytd-watch-metadata h1"
    );

    if (!titleElement) return;

    let scoreElement = document.getElementById("clickbait-score");

    if (!scoreElement) {
        scoreElement = document.createElement("div");
        scoreElement.id = "clickbait-score";

        scoreElement.style.cssText = `
            font-size: 10px;
            font-weight: bold;
            margin-top: 8px;
        `;

        titleElement.insertAdjacentElement("afterend", scoreElement);
    }

    if (score === null) {
        scoreElement.textContent = "Unable to analyse";
        scoreElement.style.setProperty("color", "white", "important");
        return;
    }

    const colour = classifyScores(score);

    const colors = {
        "dark red": "#8B0000",
        "orange": "#FF8C00",
        "light green": "#90EE90",
        "green": "#008000"
    };

    scoreElement.textContent = `Clickbait Probability: ${score.toFixed(1)}%`;

    scoreElement.style.setProperty(
        "color",
        colors[colour],
        "important"
    );
}

function classifyScores(score) {
    if (score >= 75) return "dark red";
    if (score >= 50) return "orange";
    if (score >= 25) return "light green";
    return "green";
}

function getTitle() {
    const element = document.querySelector(
        "ytd-watch-metadata h1 yt-formatted-string"
    );

    return element ? element.textContent.trim() : null;
}

async function analyseTitle() {
    const title = getTitle();

    if (!title) return;

    try {
        const model = await modelPromise;
        const score = predictClickbait(title, model);

        console.log("Title:", title);
        console.log("Clickbait probability:", score);

        displayScore(score);
    } catch (error) {
        console.error("ClickSkip ML error:", error);
        displayScore(null);
    }
}

function main() {
    let timerID = null;

    document.addEventListener("yt-navigate-finish", () => {
        analyseTitle();
    });

    const observer = new MutationObserver((mutations) => {
        const titleElement = document.querySelector(
            "ytd-watch-metadata h1 yt-formatted-string"
        );

        if (!titleElement) return;

        for (const mutation of mutations) {
            if (titleElement.contains(mutation.target)) {
                clearTimeout(timerID);

                timerID = setTimeout(() => {
                    analyseTitle();
                }, 150);

                break;
            }
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
    });

    analyseTitle();
}

main();