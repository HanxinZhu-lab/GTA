document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll
  document.documentElement.style.scrollBehavior = "smooth";

  // -----------------------
  // Bulma navbar burger
  // -----------------------
  const burgers = Array.prototype.slice.call(document.querySelectorAll('.navbar-burger'), 0);
  burgers.forEach(el => {
    el.addEventListener('click', () => {
      const target = el.dataset.target;
      const $target = document.getElementById(target);
      el.classList.toggle('is-active');
      $target.classList.toggle('is-active');
    });
  });

  // -----------------------
  // Back to top
  // -----------------------
  const btn = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    if (!btn) return;
    btn.style.display = (window.scrollY > 650) ? "block" : "none";
  });
  if (btn) {
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // -----------------------
  // Results carousel (3 per page + loop)
  // -----------------------
  const resultsEl = document.querySelector('#results-carousel');
  if (resultsEl && typeof bulmaCarousel !== "undefined") {
    if (!resultsEl.dataset.carouselInited) {
      resultsEl.dataset.carouselInited = "1";

      bulmaCarousel.attach('#results-carousel', {
        slidesToScroll: 1,
        slidesToShow: 3,     
        loop: true,          
        infinite: true,      
        autoplay: false,
        pauseOnHover: true,
        navigation: true,
        pagination: false,

        breakpoints: [
          { changePoint: 1024, slidesToShow: 2, slidesToScroll: 1 },
          { changePoint: 768,  slidesToShow: 1, slidesToScroll: 1 }
        ]
      });
    }
  }
});
