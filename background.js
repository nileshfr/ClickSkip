chrome.runtime.onInstalled.addListener((details)=>
{
    if (details.reason==="install") {
                console.log("Successfully Installed")
    }
    else if (details.reason==="update") {
                console.log("Succesfully updated")
    }
})