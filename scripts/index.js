const hamButton = document.querySelector('.ham-button');
const closeBtn = document.querySelector('.phone-menu-close-btn');
const phoneMenuLinks = document.querySelectorAll('.phone-menu-link');
const phoneMenu = document.querySelector('.phone-menu');

hamButton?.addEventListener('click', () => {
  phoneMenu?.classList.add('visible');
  console.log('clicked')
});

closeBtn?.addEventListener('click', () => {
  phoneMenu?.classList.remove('visible');
});

phoneMenuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    phoneMenu?.classList.remove('visible');

  });
});