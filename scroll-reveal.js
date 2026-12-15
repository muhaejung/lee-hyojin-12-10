(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (!reducedMotion.matches) target.classList.add('scroll-reveal-block');
    }
  }, { rootMargin: '0px 0px -20px 0px' });

  const blocks = document.querySelectorAll(
    '[data-scroll-reveal]'
  );
  for (const element of blocks) {
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      observer.observe(element);
    }
  }
})();
