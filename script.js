const openNav = document.querySelector(".open-nav");
const mobileNav = document.querySelector(".mobile-nav-links");

openNav.addEventListener('click', ()=> {
    mobileNav.classList.toggle("active");
});