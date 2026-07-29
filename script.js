// Show tooltip

let micIcon = document.getElementById("micIconshowTooltip");
let itemIcon = document.getElementById("itemIconshowTooltip");


micIcon.addEventListener("mouseover", (event) => {
    let micTooltip = document.getElementById("micTooltip")
    micTooltip.classList.remove("hide");
} )

itemIcon.addEventListener("mouseover", (event) => {
    let itemTooltip = document.getElementById("itemTooltip")
    itemTooltip.classList.remove("hide");
})

micIcon.addEventListener("mouseleave", (event) => {
    let micTooltip = document.getElementById("micTooltip")
    micTooltip.classList.add("hide");
} )


itemIcon.addEventListener("mouseleave", (event) => {
    let itemTooltip = document.getElementById("itemTooltip")
    itemTooltip.classList.add("hide");
} ) 


// Close mic popup 
let micPopupCloseBtn = document.getElementById("close_mic_pop_pop");
let PopupBoxWindow = document.getElementById("popup_box_window");
let popbox = document.getElementById("pop_box");

micPopupCloseBtn.addEventListener("click", (event) => {
   let PopupActivateSound = new Audio('assests/mic_asses_denied.mp3');
    PopupActivateSound.play();
    PopupBoxWindow.classList.add("hide");
    stopMic();
})

PopupBoxWindow.addEventListener("click", (event) => {
       let PopupActivateSound = new Audio('assests/mic_asses_denied.mp3');
    PopupActivateSound.play();
    PopupBoxWindow.classList.add("hide");
    stopMic();
    } )


popbox.addEventListener("click", (event) => {
    event.stopPropagation();
});

micIcon.addEventListener("click", (event) => {
    let PopupActivateSound = new Audio('assests/mic_assess.mp3');
    PopupActivateSound.play();
    PopupBoxWindow.classList.remove("hide");
    startMic();
} )





