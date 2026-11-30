const url =new URL(window.location.href);
const videoid =url.searchParams.get("v");
const sponserurl=new URL("https://sponsor.ajay.app/api/skipSegments");
sponserurl.searchParams.set("videoID",videoid);
sponserurl.searchParams.set("category","sponsor");

async function getSponserSegments(sponserurl) {
    try{
    const response = await fetch(sponserurl);
    if(!response.ok){
        throw new Error("Fetch Unsuccesfull!HTTP error");   
    }
    const data = await response.json();
    return data;
    }catch(error){
    console.log("Error Occured"+error);
    }
}
async function main() {
    try{
    const data=await(getSponserSegments(sponserurl));
    if (data ==null){
        throw new Error("no sponser")
    }
    const video=document.querySelector("video")
    if (!video){
        return 
    }
    setInterval(()=>{
        skipper(video,data)
    },100)
    }catch(error){
     console.log(error)   
    }
}

function skipper(video,data){
    for (const item of data) {
    const seg=item.segment;
         if (video.currentTime>=seg[0]&&video.currentTime<seg[1]){
        video.currentTime=seg[1]
     }
    }
}
main()

