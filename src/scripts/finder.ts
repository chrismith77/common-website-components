// Flavor finder: show only results whose data-tags include the chosen filter.
document.querySelectorAll<HTMLElement>("[data-finder]").forEach((root) => {
  const results = Array.from(root.querySelectorAll<HTMLElement>(".finder__result"));
  const count = root.querySelector<HTMLElement>("[data-finder-count]");
  const apply = () => {
    const picked = root.querySelector<HTMLInputElement>("input:checked")?.value ?? "all";
    let shown = 0;
    results.forEach((r) => {
      const match = picked === "all" || (r.dataset.tags ?? "").split(" ").includes(picked);
      r.hidden = !match;
      if (match) shown++;
    });
    if (count) count.textContent = `${shown} ${shown === 1 ? "match" : "matches"}`;
  };
  root.addEventListener("change", apply);
  apply();
});
