const menuBtn = document.querySelector('.phone-menu-close-btn');

menuBtn.addEventListener('click',() => {
  console.log('clicked')
})

const phoneMenuLinks = document.querySelectorAll('.phone-menu-link');

phoneMenuLinks.forEach((link) => {
  link.addEventListener('click',() => {
  })
})