const menuBtn = document.querySelector('.menu-btn');
const navbarList = document.querySelector('.navbar-list');

menuBtn.addEventListener('click', (event) => {
    event.preventDefault();
    navbarList.classList.toggle('show');
});