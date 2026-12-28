import './src/style/main.scss';
import { animateArticle } from './src/components/Blog/motion';
import { scrollingTo, scrollToSection } from './src/utils/sectionScroll';

export const onRouteUpdate = ({ location }) => animateArticle(location.pathname);

export const shouldUpdateScroll = ({ routerProps: { location } }) => {
  if (location.pathname === '/' && location.hash && location.hash === scrollingTo()) {
    window.scrollTo(0, 0);
    scrollToSection(location.hash);
    return false;
  }
  const scrollY = location.state?.blogScrollY;
  if (!Number.isFinite(scrollY)) return true;

  window.scrollTo({ top: scrollY, behavior: 'instant' });
  return false;
};
