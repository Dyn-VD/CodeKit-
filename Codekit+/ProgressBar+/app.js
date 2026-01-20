"use strict";

const progressBar = document.querySelector(".scrollBar__progress");
const hpText = document.querySelector(".hp-text");

if(progressBar && hpText){
    window.addEventListener("scroll", updateScrollProgress);
}

function updateScrollProgress(){
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const currentScroll = window.scrollY;
    
    let readPercentage = Math.round((currentScroll / maxScroll) * 100);

    progressBar.style.setProperty("--scrollbar-width", readPercentage + "%");
    
    hpText.innerText = readPercentage + " HP / 100 HP";
    
    if(readPercentage < 20) {
        progressBar.style.background = "#41f031";
    } else {
        progressBar.style.background = "linear-gradient(to bottom, #41f031, #04f704)";
    }
}