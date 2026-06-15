/* ============================================================
   BOCHUMER GIRLS — script.js
   1. Scroll-reveal for girl cards
   2. Scroll-reveal for memory items
   ============================================================ */

/* ── 1. GIRL CARDS — staggered by column ─────────────────── */
(function () {
  const cards = Array.from(document.querySelectorAll('.girl-card'));
  if (!cards.length) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const col = cards.indexOf(entry.target) % 3;
        setTimeout(() => entry.target.classList.add('revealed'), col * 80);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );
  cards.forEach((c) => obs.observe(c));
})();


/* ── 2. MEMORY ITEMS — fade up on scroll ─────────────────── */
(function () {
  const items = Array.from(document.querySelectorAll('.memory-item'));
  if (!items.length) return;

  items.forEach((c) => {
    c.style.opacity   = '0';
    c.style.transform = 'translateY(20px)';
    c.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const idx = items.indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
        }, idx * 80);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );
  items.forEach((c) => obs.observe(c));
})();
