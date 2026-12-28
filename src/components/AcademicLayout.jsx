import React, { useEffect, useRef, useState } from 'react';
import { navigate } from 'gatsby';
import { Helmet } from 'react-helmet';
import { headData } from '../mock/data';
import DensityMark from './DensityMark';
import {
  cancelSectionScroll,
  queueSectionScroll,
  scrollingTo,
  scrollToSection,
} from '../utils/sectionScroll';
import '../style/academic.scss';

const sections = ['About', 'Education', 'Projects', 'Experience', 'Blog', 'Contact'];

function Navigation({ isBlog }) {
  const home = isBlog ? '/' : '';
  const [active, setActive] = useState(isBlog ? 'Blog' : 'About');
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const items = useRef(null);
  const visit = (event, label) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    setOpen(false);
    setPreview(null);
    setActive(label);
    const { hash } = event.currentTarget;
    if (isBlog) {
      queueSectionScroll(hash);
      navigate(`/${hash}`);
    } else {
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);
      scrollToSection(hash);
    }
  };
  useEffect(() => {
    const bar = items.current;
    const link = bar.children[sections.indexOf(preview || active)];
    const position = () => {
      if (!link.offsetWidth) return;
      bar.style.setProperty('--marker-x', `${link.offsetLeft}px`);
      bar.style.setProperty('--marker-width', `${link.offsetWidth}px`);
    };
    position();
    const observer = new ResizeObserver(position);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [active, preview]);
  useEffect(() => {
    if (isBlog) return undefined;
    const update = () => {
      // Keep the indicator on the destination while passing intermediate sections.
      const destination = scrollingTo();
      const hash = destination || window.location.hash;
      const target = sections.find((label) => hash === `#${label.toLowerCase()}`);
      if (destination) {
        setActive(target);
        return;
      }
      const bottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (
        bottom &&
        target &&
        document.getElementById(target.toLowerCase()).getBoundingClientRect().top >= 50
      ) {
        setActive(target);
        return;
      }
      const current = sections.filter(
        (label) => document.getElementById(label.toLowerCase()).getBoundingClientRect().top <= 140,
      );
      setActive(bottom ? 'Contact' : current.pop() || 'About');
    };
    update();
    window.addEventListener('scroll', update);
    window.addEventListener('hashchange', update);
    return () => {
      cancelSectionScroll();
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
    };
  }, [isBlog]);
  return (
    <header>
      <nav aria-label="Main">
        <a
          href={`${home}#about`}
          className="density"
          aria-label="Shijia Min, home"
          onClick={(event) => visit(event, 'About')}
        >
          <DensityMark />
        </a>
        <button
          type="button"
          className="menu"
          aria-expanded={open}
          aria-controls="sections"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d={open ? 'M3 3 17 17M3 17 17 3' : 'M1 4H19M1 10H19M1 16H19'} />
          </svg>
        </button>
        <div id="sections" className="nav-items" ref={items} onMouseLeave={() => setPreview(null)}>
          {sections.map((label) => (
            <a
              key={label}
              href={`${home}#${label.toLowerCase()}`}
              onMouseEnter={() => setPreview(label)}
              onFocus={() => setPreview(label)}
              onBlur={() => setPreview(null)}
              onClick={(event) => visit(event, label)}
              aria-current={active === label ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default function AcademicLayout({ isBlog = false, children }) {
  return (
    <div className="academic">
      <Helmet bodyAttributes={{ class: 'academic-body' }}>
        <html lang={headData.lang || 'en'} />
        <title>{headData.title}</title>
        <meta name="description" content={headData.description} />
      </Helmet>
      <Navigation isBlog={isBlog} />
      {children}
    </div>
  );
}
