// Progressive enhancement for scroll-snap carousels.
// Markup contract: [data-carousel] > [data-carousel-track] (scroll container),
// optional [data-carousel-prev], [data-carousel-next], [data-carousel-dots], [data-carousel-toggle].
function init(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>("[data-carousel-track]");
  if (!track) return;
  const prev = root.querySelector<HTMLButtonElement>("[data-carousel-prev]");
  const next = root.querySelector<HTMLButtonElement>("[data-carousel-next]");
  const dots = root.querySelector<HTMLElement>("[data-carousel-dots]");
  const toggle = root.querySelector<HTMLButtonElement>("[data-carousel-toggle]");
  const items = Array.from(track.children) as HTMLElement[];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const step = () => (items[1] ? items[1].offsetLeft - items[0].offsetLeft : track.clientWidth);
  const index = () => Math.round(track.scrollLeft / (step() || 1));
  const goTo = (i: number) =>
    track.scrollTo({ left: Math.max(0, Math.min(items.length - 1, i)) * step(), behavior: reduce ? "auto" : "smooth" });

  const dotEls: HTMLButtonElement[] = [];
  if (dots) {
    items.forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "carousel-dot";
      b.setAttribute("aria-label", `Go to slide ${i + 1}`);
      b.addEventListener("click", () => goTo(i));
      dots.appendChild(b);
      dotEls.push(b);
    });
  }

  const update = () => {
    const i = index();
    const max = track.scrollWidth - track.clientWidth - 1;
    if (prev) prev.disabled = track.scrollLeft <= 0;
    if (next) next.disabled = track.scrollLeft >= max;
    dotEls.forEach((d, n) => d.setAttribute("aria-current", String(n === i)));
  };

  prev?.addEventListener("click", () => goTo(index() - 1));
  next?.addEventListener("click", () => goTo(index() + 1));
  track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index() - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(index() + 1); }
  });
  window.addEventListener("resize", update);
  update();

  // Optional autoplay: only when data-autoplay is set, never with reduced motion, always pausable.
  const ms = Number(root.dataset.autoplay || 0);
  if (ms && !reduce) {
    let timer: number | undefined;
    let playing = true;
    const tick = () => {
      const last = index() >= items.length - 1;
      goTo(last ? 0 : index() + 1);
    };
    const start = () => { stop(); timer = window.setInterval(tick, ms); };
    const stop = () => { if (timer) window.clearInterval(timer); timer = undefined; };
    const setPlaying = (p: boolean) => {
      playing = p;
      if (toggle) {
        toggle.textContent = p ? "Pause" : "Play";
        toggle.setAttribute("aria-label", p ? "Pause automatic slides" : "Play automatic slides");
      }
      p ? start() : stop();
    };
    toggle?.addEventListener("click", () => setPlaying(!playing));
    root.addEventListener("focusin", stop);
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", () => playing && start());
    root.addEventListener("focusout", () => playing && start());
    setPlaying(true);
  } else if (toggle) {
    toggle.hidden = true;
  }
}
document.querySelectorAll<HTMLElement>("[data-carousel]").forEach(init);
