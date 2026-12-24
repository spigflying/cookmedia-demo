(() => {
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace("reveal-pending", "reveal-entered");
      observer.unobserve(target);
    }
  }, { rootMargin: "0px 0px -96px 0px" });

  // 預設顯示內容，等觀察器就緒才準備淡入。
  for (const element of document.querySelectorAll("[data-reveal], [data-reveal-group] > *")) {
    element.classList.add("reveal-pending");
    observer.observe(element);
  }
})();
