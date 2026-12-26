import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/phase2';
import { IMAGES } from '../data/images';
import { ROUTES } from '../data/restaurant';
import { RestaurantImage } from '../components/RestaurantImage';
import { SectionHeading } from '../components/SectionHeading';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function GalleryPage() {
  useDocumentMeta({
    title: 'Gallery – EMBER & OAK Dining Room, Fire & Cocktails',
    description:
      'Explore the EMBER & OAK photo gallery featuring all 11 individual dining room, exterior, open-flame cooking, food, dessert, and cocktail images.',
    canonicalPath: ROUTES.gallery,
  });

  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastOpenedIdRef = useRef<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const openLightbox = (index: number, itemId: string) => {
    lastOpenedIdRef.current = itemId;
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    const id = lastOpenedIdRef.current;
    if (id) {
      window.setTimeout(() => {
        triggerRefs.current[id]?.focus();
      }, 20);
    }
  };

  const goPrev = () => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return prev;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  };

  const goNext = () => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return prev;
      return (prev + 1) % filteredItems.length;
    });
  };

  // Close lightbox safely if filter changes while open
  const handleSelectFilter = (catId: GalleryCategory) => {
    setLightboxIndex(null);
    setActiveFilter(catId);
  };

  // Lightbox body scroll lock, focus move, and keyboard support
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  // Desktop lightbox uses the viewport: width capped by both px and vh so
  // the proportional frame plus caption fit without a mostly-empty overlay.
  const getLightboxMaxWidthClass = (imageKey: string) => {
    if (imageKey === 'diningRoom' || imageKey === 'exterior')
      return 'max-w-[min(1120px,94vw,145vh)]';
    if (imageKey === 'redWine') return 'max-w-[min(520px,94vw,58vh)]';
    if (imageKey === 'chef' || imageKey === 'cocktail')
      return 'max-w-[min(680px,94vw,72vh)]';
    return 'max-w-[min(820px,94vw,80vh)]';
  };

  return (
    <div className="min-h-screen bg-[#10100F] text-[#F1EBDD] pt-[84px] sm:pt-[92px]">
      {/* 1. Editorial Hero Header — Fully below fixed header */}
      <section className="relative bg-[#10100F] border-b border-[#F1EBDD]/10 pt-10 pb-12 sm:pt-16 sm:pb-16 lg:py-20 overflow-hidden scroll-mt-[96px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(198,164,107,0.14),transparent_55%)] pointer-events-none"
        />
        <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 max-w-3xl">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 bg-[#C6A46B]/85 shrink-0" aria-hidden="true" />
              <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.22em] text-[#D4B47B]">
                Visual Gallery · {GALLERY_ITEMS.length} Individual Frames
              </span>
            </div>
            <h1 className="font-serif font-medium text-[#F1EBDD] leading-[1.08] tracking-[-0.015em] text-[clamp(2.4rem,5vw,4.15rem)]">
              Atmosphere, Flame &amp; Craft
            </h1>
            <p className="font-sans text-[17px] sm:text-[18px] leading-[1.7] text-[#D8D2C6] mt-5 max-w-2xl">
              Browse individual frames from the EMBER &amp; OAK concept—spanning our dusk exterior,
              fireplace dining room, wine-wall booths, open-flame cooking, signature dishes,
              desserts, and bar pours. Tap or click any image to inspect it larger.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-12 gap-3.5 sm:gap-4 items-end" aria-hidden="true">
            <div className="col-span-7">
              <RestaurantImage
                imageKey="diningRoom"
                eager
                aspectClassOverride="aspect-[628/430]"
                containerClassName="rounded-xl border border-[#F1EBDD]/15 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
              />
            </div>
            <div className="col-span-5 space-y-3.5 sm:space-y-4">
              <RestaurantImage
                imageKey="cocktail"
                eager
                aspectClassOverride="aspect-[4/3]"
                containerClassName="rounded-xl border border-[#F1EBDD]/15 shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
              />
              <RestaurantImage
                imageKey="cheesecake"
                eager
                aspectClassOverride="aspect-[4/3]"
                containerClassName="rounded-xl border border-[#F1EBDD]/15 shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Wrapped Zero-Overflow Category Filters */}
      <section
        aria-label="Gallery filter controls"
        className="bg-[#171716] border-b border-[#F1EBDD]/10 py-5"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter gallery photos by category"
            className="flex flex-wrap items-center gap-2.5"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeFilter === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectFilter(category.id)}
                  className={`relative px-4 py-2.5 min-h-[46px] rounded-lg font-sans text-[14.5px] font-medium transition-colors cursor-pointer border whitespace-nowrap ${
                    isActive
                      ? 'bg-[#C6A46B] text-[#10100F] border-[#C6A46B] font-semibold'
                      : 'bg-[#201F1C] text-[#E6DFD2] border-[#F1EBDD]/15 hover:border-[#C6A46B] hover:text-[#F1EBDD]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="font-sans text-[14px] text-[#C4BDB0] tabular-nums">
            Showing {filteredItems.length} of {GALLERY_ITEMS.length} unique images
            <span className="hidden xl:inline text-[#B8B2A6]">
              {' '}· Some dishes belong to multiple categories
            </span>
          </p>
        </div>
        <div className="xl:hidden max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 mt-2">
          <p className="font-sans text-[13.5px] text-[#B8B2A6]">
            Note: Some dishes appear in both From the Fire and Food.
          </p>
        </div>
      </section>

      {/* 3. Warm Cream Editorial Gallery Grid (always-visible captions!) */}
      <section className="bg-[#F1EBDD] text-[#171716] py-14 sm:py-18 lg:py-22">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10"
            >
              {filteredItems.map((item, idx) => {
                const isWideFeature =
                  activeFilter === 'all' && item.featuredSpan === 'wide';

                return (
                  <figure
                    key={item.id}
                    className={`flex flex-col ${
                      isWideFeature ? 'sm:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <button
                      ref={(el) => {
                        triggerRefs.current[item.id] = el;
                      }}
                      type="button"
                      onClick={() => openLightbox(idx, item.id)}
                      aria-label={`Open larger view of ${item.title}`}
                      className="group relative block w-full text-left rounded-xl overflow-hidden focus-visible:outline-2 focus-visible:outline-[#8C522B] cursor-pointer shadow-[0_14px_34px_rgba(23,23,22,0.14)] bg-[#171716]"
                    >
                      <RestaurantImage
                        imageKey={item.imageKey}
                        eager={idx < 3}
                        hoverZoom
                        aspectClassOverride={
                          isWideFeature
                            ? 'aspect-[628/325]'
                            : item.imageKey === 'redWine'
                            ? 'aspect-[4/4.2]'
                            : item.imageKey === 'chef' || item.imageKey === 'cocktail'
                            ? 'aspect-[4/3.6]'
                            : undefined
                        }
                      />
                      {/* Subtle expand affordance icon in corner — never covers caption */}
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#10100F]/75 backdrop-blur-sm border border-[#F1EBDD]/25 text-[#F1EBDD] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </button>

                    <figcaption className="mt-4 flex flex-col flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="font-serif text-[22px] font-medium text-[#171716] leading-snug">
                          {item.title}
                        </h2>
                        <span className="font-sans text-[13.5px] font-medium uppercase tracking-[0.12em] text-[#8C522B] shrink-0">
                          {item.categoryLabel}
                        </span>
                      </div>
                      <p className="font-sans text-[15.5px] leading-[1.65] text-[#403B34] mt-2">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <p className="font-sans text-[14px] text-[#524B42] mt-14 pt-6 border-t border-[#171716]/12">
            All photographs shown are individual provided EMBER &amp; OAK concept images, sized
            proportionally to preserve sharpness and subject framing. No brand collage or stock
            replacements are used.
          </p>
        </div>
      </section>

      {/* 4. Secondary CTAs */}
      <section className="bg-[#171716] text-[#F1EBDD] py-16 sm:py-20 border-t border-[#F1EBDD]/10">
        <div className="max-w-[960px] mx-auto px-5 sm:px-6 text-center">
          <SectionHeading
            eyebrow="Continue Exploring"
            title="From the Gallery to the Table"
            subtitle="Explore our interactive sample menu or plan a demonstration private dining gathering."
            theme="dark"
            align="center"
          />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link
              to={ROUTES.menu}
              className="btn-copper w-full sm:w-auto inline-flex items-center justify-center gap-2 font-sans text-[15.5px] font-semibold px-7 py-3.5 rounded-[10px] min-h-[48px]"
            >
              Explore Our Menu
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to={ROUTES.privateDining}
              className="w-full sm:w-auto inline-flex items-center justify-center font-sans text-[15.5px] font-medium px-7 py-3.5 rounded-[10px] border border-[#F1EBDD]/40 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#D4B47B] transition-colors min-h-[48px]"
            >
              Private Dining &amp; Events
            </Link>
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-[#0B0B0A]/94 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            {/* Top Bar: Counter + Close */}
            <div className="max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4 shrink-0">
              <p className="font-sans text-[14.5px] text-[#D8D2C6] tabular-nums">
                <span className="text-[#D4B47B] font-semibold">{activePhoto.categoryLabel}</span>
                <span className="mx-2 text-[#F1EBDD]/30">·</span>
                {lightboxIndex + 1} / {filteredItems.length}
              </p>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close image viewer"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#F1EBDD]/30 bg-[#171716] text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#D4B47B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Center Proportional Image Stage */}
            <div className="my-auto py-4 max-w-[1280px] w-full mx-auto flex flex-col items-center">
              <div className="w-full flex items-center justify-center gap-3 sm:gap-5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous image"
                  className="hidden sm:inline-flex shrink-0 items-center justify-center w-12 h-12 rounded-full border border-[#F1EBDD]/25 bg-[#171716]/90 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#D4B47B] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                </button>

                <motion.div
                  key={activePhoto.id}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.22 }}
                  className={`w-full ${getLightboxMaxWidthClass(activePhoto.imageKey)}`}
                >
                  <RestaurantImage
                    imageKey={activePhoto.imageKey}
                    eager
                    containerClassName="rounded-xl border border-[#F1EBDD]/15 shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
                  />
                </motion.div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next image"
                  className="hidden sm:inline-flex shrink-0 items-center justify-center w-12 h-12 rounded-full border border-[#F1EBDD]/25 bg-[#171716]/90 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#D4B47B] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>

              {/* Visible Caption & Native Resolution Note */}
              <div className="mt-5 text-center max-w-2xl px-2">
                <h2 id="lightbox-title" className="font-serif text-[26px] sm:text-[30px] text-[#F8F3E8]">
                  {activePhoto.title}
                </h2>
                <p className="font-sans text-[16.5px] sm:text-[17.5px] leading-[1.65] text-[#EDE6D8] mt-2">
                  {activePhoto.caption}
                </p>
                <p className="font-sans text-[14.5px] text-[#CFC8B8] mt-2">
                  Displayed proportionally to preserve sharpness ({IMAGES[activePhoto.imageKey].width}×
                  {IMAGES[activePhoto.imageKey].height}px source frame)
                </p>
              </div>
            </div>

            {/* Mobile Prev/Next Touch Controls */}
            <div className="sm:hidden flex items-center justify-center gap-4 pt-2 pb-1 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 min-h-[48px] rounded-lg border border-[#F1EBDD]/25 bg-[#171716] text-[#F1EBDD] font-sans text-[15px] font-medium cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 min-h-[48px] rounded-lg border border-[#F1EBDD]/25 bg-[#171716] text-[#F1EBDD] font-sans text-[15px] font-medium cursor-pointer"
              >
                Next
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Desktop subtle keyboard hint */}
            <p className="hidden sm:block text-center font-sans text-[13.5px] text-[#B8B2A6] shrink-0">
              Use Left / Right arrow keys to browse · Press Escape to close
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
