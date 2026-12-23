(() => {
  const list = document.querySelector(".ad-services__list");
  const spotlight = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

  list.addEventListener("pointermove", (event) => {
    if (!spotlight.matches || event.pointerType === "touch") return;

    const row = event.target.closest(".ad-service");
    if (!row) return;

    const bounds = row.getBoundingClientRect();
    row.style.setProperty("--service-x", `${event.clientX - bounds.left}px`);
    row.style.setProperty("--service-y", `${event.clientY - bounds.top}px`);
  }, { passive: true });
})();
