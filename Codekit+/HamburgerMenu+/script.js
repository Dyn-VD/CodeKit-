"use strict";

const hamburgerMenu = document.querySelector('.hamburger-menu');

const outsideMenu = document.querySelector('.outside-menu');

hamburgerMenu.addEventListener('click', () => {
    hamburgerMenu.classList.toggle('activation');
    outsideMenu.classList.toggle('activation');
});