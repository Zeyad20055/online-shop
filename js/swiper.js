// Swiper    الاول 
var swiperHeader = new Swiper(".slide-swp", {
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
    clickable: true,
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  loop: true,
});

// Swiper الثاني (المنتجات)
const slidesCount = document.querySelectorAll(
  ".slide_product .swiper-slide"
).length;

var swiperProducts = new Swiper(".slide_product", {
  slidesPerView: 5,
  spaceBetween: 20,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  //  فعّل اللوب بس لو فيه عدد كفاية من السلايدات
  loop: slidesCount > 5,

  breakpoints: {
    1200: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
    1000: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
    700: {
      slidesPerView: 3,
      spaceBetween: 18,
    },
    0: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
  },
});
