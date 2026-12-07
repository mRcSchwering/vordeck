(function () {
  var carousel = document.querySelector("[data-carousel]");
  if (!carousel) return;

  var track = carousel.querySelector("[data-carousel-track]");
  var slides = Array.prototype.slice.call(
    carousel.querySelectorAll("[data-carousel-slide]")
  );
  var prevBtn = carousel.querySelector("[data-carousel-prev]");
  var nextBtn = carousel.querySelector("[data-carousel-next]");
  var dotsContainer = carousel.querySelector("[data-carousel-dots]");

  if (!track || slides.length === 0) return;

  var dots = [];
  var currentIndex = 0;

  function setActiveDot(index) {
    currentIndex = index;
    dots.forEach(function (dot, i) {
      if (i === index) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  function goToSlide(index) {
    var wrapped = (index + slides.length) % slides.length;
    track.scrollTo({ left: wrapped * track.clientWidth, behavior: "smooth" });
    setActiveDot(wrapped);
  }

  slides.forEach(function (_, i) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", "Go to project " + (i + 1));
    dot.addEventListener("click", function () {
      goToSlide(i);
    });
    dotsContainer.appendChild(dot);
    dots.push(dot);
  });

  setActiveDot(0);

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      goToSlide(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      goToSlide(currentIndex + 1);
    });
  }

  var scrollTimer;
  track.addEventListener(
    "scroll",
    function () {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(function () {
        if (track.clientWidth > 0) {
          var idx = Math.round(track.scrollLeft / track.clientWidth);
          setActiveDot(Math.max(0, Math.min(slides.length - 1, idx)));
        }
      }, 60);
    },
    { passive: true }
  );
})();
