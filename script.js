const menuBtn = document.getElementById('menu-btn');
const centerNav = document.querySelector('.center-nav');

menuBtn.addEventListener('click', () => {
    centerNav.classList.toggle('show');
});

const hero = document.getElementById('hero');
const backgrounds = [
    'url(https://digitalassets.tesla.com/tesla-contents/image/upload/h_1800,w_2880,c_fit,f_auto,q_auto:best/Model-S-Main-Hero-Desktop-LHD)',
    'url(https://digitalassets.tesla.com/tesla-contents/image/upload/h_1800,w_2880,c_fit,f_auto,q_auto:best/Model-3-Main-Hero-Desktop-LHD)',
    'url(https://digitalassets.tesla.com/tesla-contents/image/upload/h_1800,w_2880,c_fit,f_auto,q_auto:best/Model-X-Main-Hero-Desktop-LHD)'
];
let currentBackground = 0;

setInterval(() => {
    hero.style.backgroundImage = backgrounds[currentBackground];
    currentBackground = (currentBackground + 1) % backgrounds.length;
}, 5000);