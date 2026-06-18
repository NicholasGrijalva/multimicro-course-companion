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

  function clamp(n) { if (!Number.isFinite(n)) n = 0; return Math.max(0, Math.min(slides.length - 1, n)); }

  function sync() {
    // derive current index from scroll position (handles swipe + buttons).
    // guard clientWidth: it can be 0 before layout settles, which would make NaN.
    const w = deck.clientWidth || 1;
    i = clamp(Math.round(deck.scrollLeft / w));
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

  // Closing slide's "Start the course" button jumps back to Module 1.
  const startBtn = document.getElementById("startBtn");
  if (startBtn) startBtn.addEventListener("click", (e) => { e.preventDefault(); go(1); });

  document.addEventListener("keydown", (e) => {
    if (["ArrowRight", "PageDown"].includes(e.key)) { e.preventDefault(); go(i + 1); }
    if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(i - 1); }
    if (e.key === "Home") { e.preventDefault(); go(0); }
    if (e.key === "End") { e.preventDefault(); go(slides.length - 1); }
  });

  let t;
  deck.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(sync, 80); }, { passive: true });
  window.addEventListener("resize", () => go(i));

  // Run the first sync once layout has resolved so labels never flash "NaN".
  requestAnimationFrame(sync);
  window.addEventListener("load", sync);
})();
