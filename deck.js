/* Horizontal deck navigation — left/right through full-screen slides.
   Content lives in index.html; this only handles movement + progress. */
(function () {
  const deck = document.getElementById("deck");
  const slides = Array.from(deck.querySelectorAll(".slide"));
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const bar = document.getElementById("bar");
  const counter = document.getElementById("counter");
  const mini = document.getElementById("mini");
  let i = 0;

  function clamp(n) { return Math.max(0, Math.min(slides.length - 1, n)); }

  function sync() {
    // derive current index from scroll position (handles swipe + buttons)
    i = clamp(Math.round(deck.scrollLeft / deck.clientWidth));
    bar.style.width = ((i + 1) / slides.length) * 100 + "%";
    counter.textContent = (i + 1) + " / " + slides.length;
    mini.textContent = slides[i].dataset.title || "";
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  }

  function go(n) {
    i = clamp(n);
    deck.scrollTo({ left: i * deck.clientWidth, behavior: "smooth" });
    // sync labels immediately; scroll listener will confirm
    setTimeout(sync, 60);
  }

  prev.addEventListener("click", () => go(i - 1));
  next.addEventListener("click", () => go(i + 1));

  document.addEventListener("keydown", (e) => {
    if (["ArrowRight", "PageDown"].includes(e.key)) { e.preventDefault(); go(i + 1); }
    if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(i - 1); }
    if (e.key === "Home") { e.preventDefault(); go(0); }
    if (e.key === "End") { e.preventDefault(); go(slides.length - 1); }
  });

  let t;
  deck.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(sync, 80); }, { passive: true });
  window.addEventListener("resize", () => go(i));

  sync();
})();
