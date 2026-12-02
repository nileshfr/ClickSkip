var intervalid=null;
function loadvideo(){
const url =new URL(window.location.href);
const videoid =url.searchParams.get("v");
const sponserurl=new URL("https://sponsor.ajay.app/api/skipSegments");
sponserurl.searchParams.set("videoID",videoid);
sponserurl.searchParams.set("category","sponsor");
return sponserurl;
}
document.addEventListener("yt-navigate-finish",()=>{
    main()
}); 

async function getSponserSegments(sponserurl) {
    try{
    const response = await fetch(sponserurl);
    if (response.status==404)
    {
        return
    }
    if(!response.ok){
        throw new Error("Fetch Unsuccesfull!HTTP error");   
    }
    const data = await response.json();
    return data;
    }catch(error){
    console.log("Error Occured"+error);
    }
}
counter=0
async function main() {
    try{
        clearInterval(intervalid)
        const url=loadvideo()
        counter+=1
        const remember=counter
        const data=await(getSponserSegments(url));
        if(counter!==remember){
            return
        }   

        if (data ==null||data.length==0){
            return
        }
        const video=document.querySelector("video")
        if (!video){
            return 
        }
        intervalid=setInterval(()=>{
            skipper(video,data)
        },1000)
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

