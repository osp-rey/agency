export default function sliders() {
  const jobsSlider = document.querySelector(".s-jobs__slider");

  if (jobsSlider) {
    const swiper = new Swiper(jobsSlider, {
      speed: 900,
      spaceBetween: 20,
      slidesPerView: "auto",
      // autoplay: {
      //   delay: 6000
      // },
      navigation: {
        prevEl: ".s-jobs .slider-arrow._prev",
        nextEl: ".s-jobs .slider-arrow._next",
      },
      pagination: {
        el: ".s-jobs .slider-pagination",
        clickable: true,
      },
      breakpoints: {
        1366: {
          spaceBetween: 20,
          slidesPerView: 5,
        },
      },
    });
  }
}
