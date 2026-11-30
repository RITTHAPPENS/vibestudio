(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Nav hairline once the page has moved
  const nav = document.querySelector(".nav");
  const sentinel = document.createElement("div");
  sentinel.style.cssText = "position:absolute;top:0;height:1px;width:1px";
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => nav.classList.toggle("is-scrolled", !e.isIntersecting)).observe(sentinel);

  // Mobile contact dock appears once the hero buttons have scrolled away
  const dock = document.querySelector(".dock");
  const heroActions = document.querySelector(".hero__actions");
  if (dock && heroActions && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => dock.classList.toggle("is-visible", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(heroActions);
  } else if (dock) {
    dock.classList.add("is-visible");
  }

  if (reduce || !("IntersectionObserver" in window)) return;

  // Hero plays on load, the other arches open as they enter the viewport
  const hero = document.querySelectorAll(".hero .reveal-text, .hero .reveal-arch");
  requestAnimationFrame(() => requestAnimationFrame(() => hero.forEach((el) => el.classList.add("is-in"))));

  // Observe the unclipped parent: a fully clipped element never reports as intersecting
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".reveal-arch").forEach((el) => el.classList.add("is-in"));
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0 });

  document.querySelectorAll("main > section:not(.hero)").forEach((section) => {
    if (section.querySelector(".reveal-arch")) io.observe(section);
  });
})();
