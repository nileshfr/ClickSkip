function displayScore(score) {
    const titleElement = document.querySelector(
        "ytd-watch-metadata h1"
    );

    if (!titleElement) {
        console.log("Title container not found");
        return;
    }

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

    const colour = classifyscores(score);

    const colors = {
        "dark red": "#8B0000",
        "orange": "#FF8C00",
        "light green": "#90EE90",
        "green": "#008000"
    };

    scoreElement.textContent = `Clickbait Score: ${score.toFixed(1)}%`;

    scoreElement.style.setProperty(
        "color",
        colors[colour],
        "important"
    );
}
function classifyscores(score){
    if (score === null){
        return "no score";
    }
    else if (score >= 75){
        return "dark red";
    }
    else if (score >= 50){
        return "orange";
    }
    else if (score >= 25){
        return "light green";
    }
    else {
        return "green";
    }
}
function gettitle(){
    const v=document.querySelector("ytd-watch-metadata h1 yt-formatted-string")
    if (v==null){
        return null
    }
    return v.textContent.trim()
}
function calculatescore(title){
    if (!title) {
        return null;
    }
    let letters = title.match(/[a-zA-Z]/g);
    if(!letters){
        return 0
    }
    const titleupper=title.match(/[A-Z]/g)
    if(!titleupper){
        titleupper=[]
    }
    const uppercasepercentage=(titleupper.length/letters.length)*100
    return uppercasepercentage
}
function toOBserve(){


}

function main(){
    let timerID=null;
    document.addEventListener("yt-navigate-finish",()=>{
        const v =(gettitle())
        const pert=calculatescore(v)
        console.log(pert)
    }); 
const observer = new MutationObserver((mutations) => {
    const titleElement = document.querySelector(
        "ytd-watch-metadata h1 yt-formatted-string"
    );
    if(!titleElement)return;
    for(const mutation of mutations){
        if(titleElement.contains(mutation.target)){
            clearTimeout(timerID);
        timerID = setTimeout(() => {
        displayScore(calculatescore(gettitle()));
    }, 100);
}}});

    observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true});
    
    
}
main()