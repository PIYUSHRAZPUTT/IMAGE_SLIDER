(function () {
  const slidesEl = document.querySelector("#slides");
  const sliderEl = document.querySelector("#slider");
  const prevBtn = document.querySelector("#prevBtn");
  const nextBtn = document.querySelector("#nextBtn");
  const dotsEl = document.querySelector("#dots");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const count = slides.length;
  let index = 0;
  let autoplay = true;
  let intervalMs = 3000;
  let timer = null;

  slides.forEach((s, i) => {
    const d = document.createElement("button");
    d.className = "dot";
    d.setAttribute("aria-label", "Go to slide" + (i + 1));
    d.setAttribute("role", "tab");
    d.dataset.index = i;
    d.addEventListener("click", () => goTo(parseInt(d.dataset.index)));
    dotsEl.appendChild(d);
  });

  const dots = Array.from(dotsEl.children);

  function update() {
    // translate slides container
    slidesEl.style.transform = `translateX(-${index * 100}%)`;

    //  update dots
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    dots.forEach((d, i) => {
      if (i === index) d.setAttribute("aria-current");
      else d.removeAttribute("aria-current");
    });
  }

  function goTo(i) {
    index = (i + count) % count;
    update();
    resetTimer();
  }

  function next() {
    goTo(index + 1);
  }
  function prev() {
    goTo(index - 1);
  }

  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  //   keyboard accessibility
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });

  //   autoplay
  function resetTimer() {
    if (!autoplay) return;
    if (timer) clearInterval(timer);
    timer = setInterval(() => next(), intervalMs);
  }

  // pause on hover/focus
  sliderEl.addEventListener("mouseenter", () => {
    if (timer) clearInterval(timer);
  });
  sliderEl.addEventListener("mouseleave", () => resetTimer());
  sliderEl.addEventListener("focusin", () => {
    if (timer) clearInterval(timer);
  });
  sliderEl.addEventListener("focusout", () => resetTimer());

  // init
  update();
  resetTimer();

//   expose for debugging (optional)
window._slider={goTo, next, prev};
})();
