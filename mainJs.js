
let header = document.querySelector('header');
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let navlinks = document.querySelectorAll('.navbar li a');

navlinks.forEach((link) => {
    link.addEventListener('click',() => {
        navlinks.forEach(l => l.classList.remove('home-active'));
        link.classList.add('home-active');

    })
})
window.addEventListener('scroll' , () => {
    header.classList.toggle('shadow', window.scrollY > 0);
})


window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 0);
});

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}
const homeSwiper = new Swiper('.home', {
    loop: true,
    speed: 800, 
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    effect: 'slide', 
    grabCursor: true, 
});


const comingSwiper = new Swiper('.coming-cont', {
    loop: true,
    slidesPerView: 4, 
    spaceBetween: 20,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },
    breakpoints: {
        0: {
            slidesPerView: 2.5,
        },
        600: {
            slidesPerView: 4.3,
        },
        900: {
            slidesPerView: 5,
        },
        1200: {
            slidesPerView: 4, 
        },
        1500: {
            slidesPerView: 5, 
        },
    },
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


