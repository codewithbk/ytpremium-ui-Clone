let itemBox = document.getElementById("dot_item_main_primary");
let container = document.getElementById("main_container");
let boxItemBoxOpen = false;
let theme = document.getElementById("dot_item_2");
let waitime = 0;
let items = document.querySelectorAll('#dot_item_1, #dot_item_2, #dot_item_3, #dot_item_4, #dot_item_5, #dot_item_6, #dot_item_7, #dot_item_8, #dot_item_9');
let them_item = document.querySelectorAll('#items_for_appearnes_theme1, #items_for_appearnes_theme2, #items_for_appearnes_theme3, #items_for_appearnes_theme4 , #items_for_appearnes_theme5');
const gobacktomainmenubytheme = document.getElementById('gobacktomainmenu_bytheme');

// These entire code is for just hide the toggle item at every time and every place acc. to need
itemIcon.addEventListener("click", (event) => {
    if (boxItemBoxOpen == false) {
        itemBox.classList.remove("hide");
        ShowTheMainMenuOfItem();
        boxItemBoxOpen = true;
    } else {
        itemBox.classList.add("hide");
        ShowTheMainMenuOfItem();
        boxItemBoxOpen = false;
    }
    // They just stop the parent whevenr cursor inside the child
    event.stopPropagation();
});

itemBox.addEventListener("click", (event) => {
    event.stopPropagation();

})


document.addEventListener("click", (event) => {
    itemBox.classList.add("hide");
    ShowTheMainMenuOfItem();
    boxItemBoxOpen = false;
})


// These function provide all the hide animation
function hideTheMainMenuOfItem() {

    items.forEach((items, Index) => {
        setTimeout(() => {
            items.classList.add("dot_item_wave_out")
        }, (Index + 1) * 50)
    })
    waitime = items.length * 100;

}


/* THE ALL ARE MAINMEUN() SUB FUNCTION */


function MainMenu() {
    // Slide the theme meun
    them_item.forEach((value, Index) => {
            setTimeout(() => {
                value.classList.add("dot_item_wave_ou2")
            }, (Index + 1) * 50)
    })

    // Hide the theme meanu and Unhide the menu
    let main_cont = document.getElementById('custom_html_for_tootltip');
    setTimeout(() => {
        items.forEach(element => {
            element.style.display = "";
        })
        main_cont.classList.add("hide")
    }, them_item.length * 100)

    //  Let come the Main Menu
        
       items.forEach((items, Index) => {
        setTimeout(() => {
            items.classList.remove("dot_item_wave_out")
        }, (Index + 3) * 190)
    })

}

gobacktomainmenubytheme.addEventListener("click", (e) => {
    MainMenu()
})

function showthemeOption() {
    let main_cont = document.getElementById('custom_html_for_tootltip');
    setTimeout(() => {
        items.forEach(element => {
            element.style.display = "none";
        })
        main_cont.classList.remove("hide")

        them_item.forEach((value, Index) => {
            setTimeout(() => {
                value.classList.remove("dot_item_wave_ou2")
            }, (Index + 1) * 50)
        })

    }, waitime);
}

function ShowTheMainMenuOfItem() {

    items.forEach((items) => {
        items.classList.remove("dot_item_wave_out")
    })
}

// These is for wheveeversome one click on any toogle content been changed
theme.addEventListener("click", (e) => {
    hideTheMainMenuOfItem();
    showthemeOption()
})




//   For quick q_and_a section
const itemss = document.querySelectorAll(".qanditem");

itemss.forEach((item) => {
    item.addEventListener("click", () => {

        const content = document.getElementById(item.id + "1");
        const image = document.getElementById(item.id + "2");

        if (content.classList.contains("hide")) {
            // Open
            content.classList.remove("hide");
            image.classList.add("rotate_me");
        } else {
            // Close
            content.classList.add("hide");
            image.classList.remove("rotate_me");
        }

    });
});