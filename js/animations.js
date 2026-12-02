// ========== SCROLL REVEAL ANIMATION ==========
const revealTargets = document.querySelectorAll(
  [
    ".section__title",
    ".cta-card",
    ".footer__col",
  ].join(", "),
);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("reveal");
      observer.unobserve(entry.target);
    });
  }, observerOptions);

  revealTargets.forEach((element) => {
    element.classList.add("reveal-init");
    observer.observe(element);
  });
}
