import React, { useEffect, useRef } from 'react';

const DensityMark = () => {
  const mark = useRef(null);
  useEffect(() => {
    const svg = mark.current;
    const [right, left] = svg.children;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let moving = false;
    const reset = () => {
      if (!moving) return;
      left.style.transform = '';
      right.style.transform = '';
      moving = false;
    };
    const move = (event) => {
      if (event.pointerType !== 'mouse' || motion.matches) return;
      const { x, y, width } = svg.getBoundingClientRect();
      const dx = (event.clientX - x) / width - 0.5;
      const dy = (event.clientY - y) / width - 0.5;
      const weight = Math.min(1, (1.35 - Math.hypot(dx, dy)) * 1.6);
      if (weight <= 0) {
        reset();
        return;
      }
      // Move the peaks by at most one SVG unit and widen each around its own mean.
      const shift = Math.tanh(dx * 3) * weight;
      const spread = Math.tanh(dy * 3) * weight * 0.09;
      left.style.transform = `translateX(${shift}px) scaleX(${1 + spread})`;
      right.style.transform = `translateX(${shift * 0.8}px) scaleX(${1 - spread})`;
      moving = true;
    };
    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    motion.addEventListener('change', reset);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <svg
      ref={mark}
      width="48"
      height="48"
      viewBox="0 0 32 32"
      fill="none"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path
        d="M8 26C18 26 16 9 22 9S24 26 30 26"
        stroke="#4986ab"
        strokeWidth="1.8"
        style={{ transformOrigin: '22px 26px' }}
      />
      <path
        d="M2 26C7 26 4 5 10 5S13 26 24 26"
        stroke="#185375"
        strokeWidth="2"
        style={{ transformOrigin: '10px 26px' }}
      />
    </svg>
  );
};

export default DensityMark;
