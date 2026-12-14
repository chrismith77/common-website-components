// Mobile menu toggle. Without JS the nav simply stays visible.
document.querySelectorAll<HTMLElement>(".header").forEach((header) => {
  const btn = header.querySelector<HTMLButtonElement>(".header__toggle");
  const nav = header.querySelector<HTMLElement>(".header__nav");
  if (!btn || !nav) return;
  const set = (open: boolean) => {
    btn.setAttribute("aria-expanded", String(open));
    header.toggleAttribute("data-menu-open", open);
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
  header.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); }
  });
  set(false);
});
