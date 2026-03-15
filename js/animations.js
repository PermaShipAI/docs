// PermaShip.ai — Scroll-triggered animations
(function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-animate], [data-animate-stagger]').forEach((el) => {
      observer.observe(el);
    });
  });
})();
