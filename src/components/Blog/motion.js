const easing = 'cubic-bezier(0.22, 0.8, 0.25, 1)';
const canAnimate = () =>
  Boolean(Element.prototype.animate) &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Measure the text itself. The link and heading can both span an entire column.
function textRect(element) {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
}

let pendingTitle;

export function rememberTitle(link, path) {
  pendingTitle = canAnimate() ? { path, rect: textRect(link) } : null;
}

// Gatsby has mounted the destination and restored its scroll position at this point.
export function animateArticle(path) {
  const source = pendingTitle;
  pendingTitle = null;
  if (source?.path !== path || !canAnimate()) return;
  const article = document.querySelector('.blog-article');
  if (!article) return;
  const title = article.querySelector('h1');
  const from = source.rect;
  const to = textRect(title);
  if (!from.width || !to.width) return;
  const x = from.left - to.left;
  const y = from.top - to.top;
  const box = title.getBoundingClientRect();
  const origin = `${to.left - box.left}px ${to.top - box.top}px`;
  title.animate(
    [
      {
        transformOrigin: origin,
        transform: `translate(${x}px, ${y}px) scale(${from.width / to.width})`,
      },
      { transformOrigin: origin, transform: 'none' },
    ],
    { duration: 420, easing },
  );
  article.querySelectorAll(':scope > :not(h1)').forEach((element) => {
    element.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 300,
      delay: 130,
      fill: 'backwards',
      easing,
    });
  });
}

// The archive remounts on category navigation. Keep measurements outside the
// component, but never put them in history where Back could replay them.
let pendingList;

export function rememberList(list, path, filter) {
  if (!canAnimate()) return;
  const { top, height } = list.getBoundingClientRect();
  const positions = new Map();
  list.querySelectorAll('.post').forEach((row) => {
    positions.set(row.dataset.slug, row.getBoundingClientRect().top - top);
  });
  pendingList = { path, filter, positions, height };
}

export function animateList(list, filter) {
  if (!pendingList) return;
  const prev = pendingList;
  if (prev.path !== window.location.pathname || prev.filter !== filter) return;
  pendingList = null;
  if (!canAnimate()) return;
  // On rapid changes, start at the current visual positions, not the previous targets.
  list.getAnimations({ subtree: true }).forEach((animation) => {
    if (animation.id === 'post-reorder') animation.cancel();
  });
  const { top, height } = list.getBoundingClientRect();
  const timing = { id: 'post-reorder', duration: 320, easing };
  list.querySelectorAll('.post').forEach((row) => {
    const oldY = prev.positions.get(row.dataset.slug);
    const delta = oldY === undefined ? 10 : oldY - (row.getBoundingClientRect().top - top);
    if (!delta) return;
    row.animate(
      [
        { transform: `translateY(${delta}px)`, opacity: oldY === undefined ? 0 : 1 },
        { transform: 'none', opacity: 1 },
      ],
      timing,
    );
  });
  if (height !== prev.height) {
    list.animate([{ height: `${prev.height}px` }, { height: `${height}px` }], timing);
  }
}
