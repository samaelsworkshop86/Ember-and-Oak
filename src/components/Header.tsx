import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PRIMARY_NAV_LINKS, RESTAURANT_CONFIG, ROUTES } from '../data/restaurant';
import { BrandLockup } from './OakLogo';

export function Header() {
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const isHome = location.pathname === ROUTES.home;

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Body scroll lock, Escape handling, and focus management for mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const showSolid = scrolled || !isHome || mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          showSolid
            ? 'bg-[#10100F]/95 backdrop-blur-md border-b border-[#F1EBDD]/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#10100F]/80 via-[#10100F]/45 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-[76px] sm:h-[86px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: Copper oak-tree logo, EMBER & OAK, KITCHEN | BAR | SOCIAL */}
          <Link
            to={ROUTES.home}
            aria-label={`${RESTAURANT_CONFIG.brandName} Home`}
            className="rounded-sm shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-[#C6A46B]"
          >
            <BrandLockup size="header" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8 min-w-0"
          >
            {PRIMARY_NAV_LINKS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative font-sans text-[15px] font-medium tracking-[0.015em] py-2 whitespace-nowrap shrink-0 transition-colors duration-200 group ${
                    isActive ? 'text-[#F1EBDD]' : 'text-[#E3DDD2]/90 hover:text-[#F1EBDD]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0.5 h-[1.5px] bg-[#C6A46B] origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={ROUTES.reservations}
              className="hidden sm:inline-flex items-center justify-center btn-copper font-sans text-[14px] xl:text-[15px] font-semibold tracking-[0.01em] px-5 xl:px-7 py-2.5 xl:py-3 rounded-[10px] whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Reserve a Table
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#F1EBDD]/20 bg-[#171716]/75 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#C6A46B] transition-colors shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] lg:hidden bg-[#10100F] flex flex-col h-[100dvh] max-h-[100dvh] overflow-hidden"
          >
            {/* Top Bar inside Drawer */}
            <div className="px-4 sm:px-6 pt-[env(safe-area-inset-top)] min-h-[76px] h-[calc(76px+env(safe-area-inset-top))] flex items-center justify-between border-b border-[#F1EBDD]/10 shrink-0">
              <Link
                to={ROUTES.home}
                onClick={() => setMobileOpen(false)}
                aria-label={`${RESTAURANT_CONFIG.brandName} Home`}
              >
                <BrandLockup size="header" />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#F1EBDD]/20 bg-[#171716] text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#C6A46B] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Links & Contact Block with Safe Bottom Spacing */}
            <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain px-6 pt-5 sm:pt-8 pb-[max(2.75rem,calc(env(safe-area-inset-bottom)+2.25rem))] flex flex-col justify-between gap-6">
              <nav aria-label="Mobile primary navigation" className="flex flex-col divide-y divide-[#F1EBDD]/10">
                {PRIMARY_NAV_LINKS.map((item, idx) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: 0.04 * idx }}
                    >
                      <Link
                        to={item.path}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between gap-3 py-3.5 sm:py-4 min-h-[50px] sm:min-h-[56px] font-serif text-[24px] sm:text-[26px] transition-colors ${
                          isActive ? 'text-[#C6A46B]' : 'text-[#F1EBDD] hover:text-[#C6A46B]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="font-sans text-[13.5px] uppercase tracking-[0.16em] text-[#D4B47B] shrink-0">
                            Current
                          </span>
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="pt-6 sm:pt-8 space-y-4 sm:space-y-5 border-t border-[#F1EBDD]/10 shrink-0">
                <Link
                  to={ROUTES.reservations}
                  onClick={() => setMobileOpen(false)}
                  className="btn-copper w-full inline-flex items-center justify-center font-sans text-[16px] font-semibold px-6 py-3.5 rounded-[10px] min-h-[48px]"
                >
                  Reserve a Table
                </Link>
                <div className="text-[15px] text-[#C4BDB0] leading-relaxed break-words">
                  <p className="text-[#F1EBDD] font-medium">{RESTAURANT_CONFIG.location.street}</p>
                  <p>{RESTAURANT_CONFIG.location.cityStateZip}</p>
                  <p className="mt-1 tabular-nums">{RESTAURANT_CONFIG.location.phone} · Demo Placeholder</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
