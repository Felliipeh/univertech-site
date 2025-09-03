const hamburger = document.querySelector('.header__hamburger');
const menu = document.querySelector('.header__menu');
hamburger.addEventListener('click', () => {
  menu.classList.toggle('active');
});