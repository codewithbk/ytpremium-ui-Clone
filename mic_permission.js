let stream = null;
let micState = false;
let h1ofcontent = document.getElementById("data_of_pop_box_content_h1");
let pofcontent = document.getElementById("data_of_pop_box_content_p");
let micActiveBtnIcon = document.getElementById("micBtn")
let micActiveBtnIconImg = document.getElementById("micBtnimg")


// micBtnActive
// micBtnActive_img

// These function check isMicroPhone is Allowed or not
async function isMircoPhoneAllowed() {
    const permission = await navigator.permissions.query({
        name: "microphone"
    });
    return await permission.state;
}

function startMicUi(){
    h1ofcontent.innerText = "Listening…  "
    pofcontent.style.visibility = "hidden"
    micActiveBtnIcon.classList.add("micBtnActive");
    micActiveBtnIconImg.classList.add("micBtnActive_img");
    
}

function HideMicUi(){
    h1ofcontent.innerText = "Search with your voice "
    pofcontent.style.visibility = "visible"
        micActiveBtnIcon.classList.remove("micBtnActive");
    micActiveBtnIconImg.classList.remove("micBtnActive_img");
}
function WantAccessUi(){
    h1ofcontent.innerText = "Please Provide Access.."
    pofcontent.style.visibility = "visible"
    pofcontent.innerText = "You need to provide access of microphone to use these feature"
        micActiveBtnIcon.classList.remove("micBtnActive");
    micActiveBtnIconImg.classList.remove("micBtnActive_img");
}

// Start the mic
async function startMic() {
    let result = await isMircoPhoneAllowed();
    
    if(micState) return  //  It mean mic is working so why we start the mic we return it

    if (result == "prompt") {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ audio: true }); // Asking for permission request
            let beat = new Audio('assests/mic_access_grant.mp3'); // Here the audio been played
            beat.play();
            micState = true;  // say mic is working now and stopMic() ready to use
            startMicUi();
        } catch (err) {
            if (err.name === "NotAllowedError") {
                let beat = new Audio('assests/mic_asses_denied.mp3');
                beat.play();
                HideMicUi();
            }
            if (err.name === "NotFoundError") {
                let beat = new Audio('assests/mic_asses_denied.mp3');
                beat.play();
                HideMicUi();
            }
            HideMicUi();
            console.log(err); // Remove when site go live
        }
     } 
    //  On denied we want something diffrent 
     else if (result == "denied"){ 
        let beat = new Audio('assests/mic_asses_denied.mp3');
        beat.play();
        WantAccessUi();
    } else {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true }); // Activate microphone if permission granted
        micState = true; // say mic is working now and stopMic() ready to use
        startMicUi();
    }

}


async function stopMic() {

    if (micState == false) return;  // Nothing to stop mic is not open that mean

    let result = await isMircoPhoneAllowed();

    if (result == 'granted' || 'prompt'){
        stream.getTracks().forEach(track => track.stop()); // stop the mic 
        stream = null;
        micState = false;
        HideMicUi();
    } 
    stream = null;
}

let micBtn = document.getElementById("micBtn");
micBtn.addEventListener("click", (event) => {
    startMic();
})