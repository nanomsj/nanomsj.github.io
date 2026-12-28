let destination = null;
let frame;
const interrupts = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate'];

export function cancelSectionScroll() {
  if (!destination) return;
  cancelAnimationFrame(frame);
  destination = null;
  interrupts.forEach((event) => window.removeEventListener(event, cancelSectionScroll));
}

export function scrollingTo() {
  return destination;
}

// Hold the intent only until Gatsby mounts the homepage. Back/Forward must not replay it.
export function queueSectionScroll(hash) {
  destination = hash;
}

export function scrollToSection(hash) {
  cancelSectionScroll();
  const section = document.getElementById(hash.slice(1));
  if (!section) return;
  const start = window.scrollY;
  const margin = parseFloat(window.getComputedStyle(section).scrollMarginTop) || 0;
  const top = start + section.getBoundingClientRect().top - margin;
  const limit = document.documentElement.scrollHeight - window.innerHeight;
  const end = hash === '#about' ? 0 : Math.max(0, Math.min(top, limit));
  const distance = end - start;
  if (Math.abs(distance) < 1 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, end);
    return;
  }

  destination = hash;
  interrupts.forEach((event) =>
    window.addEventListener(event, cancelSectionScroll, { passive: true }),
  );
  const duration = Math.min(580, 300 + Math.abs(distance) * 0.21);
  const begin = performance.now();
  const step = (now) => {
    const progress = Math.min(1, Math.max(0, (now - begin) / duration));
    window.scrollTo(0, start + distance * (1 - (1 - progress) ** 3));
    if (progress < 1) frame = requestAnimationFrame(step);
    else cancelSectionScroll();
  };
  frame = requestAnimationFrame(step);
}
