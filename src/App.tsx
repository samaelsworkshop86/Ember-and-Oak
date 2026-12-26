import { useLayoutEffect } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { GalleryPage } from './pages/GalleryPage';
import { PrivateDiningPage } from './pages/PrivateDiningPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfUsePage } from './pages/TermsOfUsePage';
import { ROUTES } from './data/restaurant';

let scrollResetTimer: number | undefined;
function scrollToPageTop() {
  const root = document.documentElement;
  // Hold smooth-scroll off through the route transition: restoring it
  // immediately lets CSS scroll-behavior animate (and strand) the reset.
  root.style.scrollBehavior = 'auto';
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  window.clearTimeout(scrollResetTimer);
  scrollResetTimer = window.setTimeout(() => {
    root.style.scrollBehavior = '';
  }, 450);
}

function RouteScrollReset() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    // The clicked footer/header link stays mounted and focused across the
    // route change; blur it so focus/scroll-anchoring cannot pull the new
    // page back down to the footer.
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    scrollToPageTop();
    const raf = window.requestAnimationFrame(scrollToPageTop);
    return () => window.cancelAnimationFrame(raf);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence mode="wait" onExitComplete={scrollToPageTop}>
      <motion.div
        key={location.pathname}
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={prefersReduced ? undefined : { opacity: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.menu} element={<MenuPage />} />
          <Route path={ROUTES.ourStory} element={<OurStoryPage />} />
          <Route path={ROUTES.gallery} element={<GalleryPage />} />
          <Route path={ROUTES.privateDining} element={<PrivateDiningPage />} />
          <Route path={ROUTES.reservations} element={<ReservationsPage />} />
          <Route path={ROUTES.contact} element={<ContactPage />} />
          <Route path={ROUTES.privacy} element={<PrivacyPolicyPage />} />
          <Route path={ROUTES.terms} element={<TermsOfUsePage />} />
          {/* Unknown paths fall back cleanly to Home rather than dead-ending */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
        <RouteScrollReset />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:px-5 focus:py-3 focus:rounded-lg focus:bg-[#C6A46B] focus:text-[#10100F] focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <div className="min-h-screen flex flex-col bg-[#10100F] text-[#F1EBDD] overflow-x-clip">
          <Header />
          <main id="main-content" className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
          <ScrollToTop />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
