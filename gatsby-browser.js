import './src/style/main.scss';
import { animateArticle } from './src/components/Blog/motion';

export const onRouteUpdate = ({ location }) => animateArticle(location.pathname);

export const shouldUpdateScroll = ({ routerProps: { location } }) => {
  const scrollY = location.state?.blogScrollY;
  if (!Number.isFinite(scrollY)) return true;

  window.scrollTo({ top: scrollY, behavior: 'instant' });
  return false;
};
