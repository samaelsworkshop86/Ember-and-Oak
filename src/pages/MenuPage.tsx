import { type KeyboardEvent, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Flame } from 'lucide-react';
import {
  DIETARY_LEGEND,
  MENU_CATEGORIES,
  type DietaryCode,
  type MenuCategory,
} from '../data/menu';
import { ROUTES } from '../data/restaurant';
import { RestaurantImage } from '../components/RestaurantImage';
import { SectionHeading } from '../components/SectionHeading';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const DIETARY_FILTERS: Array<{ code: 'ALL' | DietaryCode; label: string }> = [
  { code: 'ALL', label: 'All Items' },
  { code: 'GF', label: 'Gluten-Free (GF)' },
  { code: 'V', label: 'Vegetarian (V)' },
  { code: 'VG', label: 'Plant-Based (VG)' },
];

export function MenuPage() {
  useDocumentMeta({
    title: 'Our Menu – EMBER & OAK Wood-Fired Dining',
    description:
      'Browse the EMBER & OAK sample menu featuring wood-fired steaks, seafood, soups, salads, burgers, desserts, signature cocktails, and cellar wines.',
    canonicalPath: ROUTES.menu,
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const prefersReduced = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [dietaryFilter, setDietaryFilter] = useState<'ALL' | DietaryCode>('ALL');
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');

  const queryCategory = searchParams.get('category');
  const activeCategory: MenuCategory = useMemo(() => {
    const found = MENU_CATEGORIES.find((cat) => cat.id === queryCategory);
    return found ?? MENU_CATEGORIES[0];
  }, [queryCategory]);

  const selectCategory = (categoryId: string) => {
    setViewMode('single');
    setSearchParams({ category: categoryId }, { replace: true });
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (index + 1) % MENU_CATEGORIES.length;
      tabRefs.current[next]?.focus();
      selectCategory(MENU_CATEGORIES[next].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (index - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length;
      tabRefs.current[prev]?.focus();
      selectCategory(MENU_CATEGORIES[prev].id);
    } else if (e.key === 'Home') {
      e.preventDefault();
      tabRefs.current[0]?.focus();
      selectCategory(MENU_CATEGORIES[0].id);
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = MENU_CATEGORIES.length - 1;
      tabRefs.current[last]?.focus();
      selectCategory(MENU_CATEGORIES[last].id);
    }
  };

  const filterItems = (category: MenuCategory) => {
    if (dietaryFilter === 'ALL') return category.items;
    return category.items.filter((item) => item.dietary?.includes(dietaryFilter));
  };

  const totalItemCount = useMemo(
    () => MENU_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0),
    []
  );

  const visibleCategories = viewMode === 'all' ? MENU_CATEGORIES : [activeCategory];

  return (
    <div className="min-h-screen bg-[#10100F] text-[#F1EBDD] pt-[84px] sm:pt-[92px]">
      {/* Page Hero Header — Restrained dark editorial framing with generous clearance below fixed header */}
      <section className="relative bg-[#10100F] border-b border-[#F1EBDD]/10 pt-10 pb-12 sm:pt-16 sm:pb-16 lg:py-20 overflow-hidden scroll-mt-[96px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(184,117,73,0.16),transparent_52%)] pointer-events-none"
        />
        <div className="relative max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-4">
                <span className="h-px w-10 bg-[#C6A46B]/80 shrink-0" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
                  Our Menu · Sample Concept
                </span>
              </div>
              <h1 className="font-serif font-medium text-[#F1EBDD] leading-[1.1] tracking-[-0.015em] text-[clamp(2.35rem,5vw,4.15rem)]">
                Crafted Over Open Flame
              </h1>
              <p className="font-sans text-[17px] sm:text-[18px] leading-[1.7] text-[#D8D2C6] mt-5 max-w-2xl">
                Explore {MENU_CATEGORIES.length} curated categories and {totalItemCount}{' '}
                demonstration dishes from our wood-fired grill, seasonal pantry, pastry bench, and
                walnut bar.
              </p>
              <p className="font-sans text-[14.5px] leading-relaxed text-[#D4B47B] mt-4">
                Demonstration Menu Notice: All menu items, dietary notes, and prices shown below are
                fictional sample content for demonstration review.
              </p>
            </div>

            {/* Contained Editorial Trio (no stretched banners!) */}
            <div className="lg:col-span-5 grid grid-cols-12 gap-3.5 sm:gap-4 items-end">
              <div className="col-span-7">
                <RestaurantImage
                  imageKey="steak"
                  eager
                  aspectClassOverride="aspect-[6/5]"
                  containerClassName="rounded-xl border border-[#F1EBDD]/15 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
                />
              </div>
              <div className="col-span-5 space-y-3.5 sm:space-y-4">
                <RestaurantImage
                  imageKey="salmon"
                  eager
                  aspectClassOverride="aspect-[4/3]"
                  containerClassName="rounded-xl border border-[#F1EBDD]/15 shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
                />
                <RestaurantImage
                  imageKey="cocktail"
                  eager
                  aspectClassOverride="aspect-[4/3]"
                  containerClassName="rounded-xl border border-[#F1EBDD]/15 shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation — Wrapped grid on phone/tablet so ALL 10 categories are visible without sideways scrolling; sticky single/wrapped bar on desktop */}
      <nav
        id="menu-categories"
        aria-label="Menu category navigation"
        className="lg:sticky lg:top-[86px] z-30 bg-[#171716]/96 backdrop-blur-md border-b border-[#F1EBDD]/12 shadow-[0_6px_24px_rgba(0,0,0,0.3)] scroll-mt-[88px]"
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-6 py-4 lg:py-2">
          <p className="lg:hidden font-sans text-[13.5px] uppercase tracking-[0.18em] text-[#D4B47B] mb-3 font-medium">
            Browse All 10 Categories
          </p>
          <div
            role="tablist"
            aria-label="Menu categories"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-10 gap-2 lg:gap-1.5"
          >
            {MENU_CATEGORIES.map((category, index) => {
              const isSelected = viewMode === 'single' && category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`tab-${category.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={isSelected || (viewMode === 'all' && index === 0) ? 0 : -1}
                  onClick={() => selectCategory(category.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`relative px-3 sm:px-3.5 lg:px-2 py-2.5 lg:py-2 min-h-[46px] lg:min-h-[42px] rounded-lg font-sans text-[14px] lg:text-[13.5px] font-medium leading-tight text-center transition-colors cursor-pointer flex items-center justify-center border ${
                    isSelected
                      ? 'text-[#10100F] border-[#C6A46B]'
                      : 'text-[#E3DDD2] border-[#F1EBDD]/12 bg-[#201F1C]/80 lg:border-transparent lg:bg-transparent hover:text-[#F1EBDD] hover:bg-[#292825]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeMenuTab"
                      transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-[#C6A46B]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Warm Cream Editorial Menu Canvas */}
      <section className="bg-[#F1EBDD] text-[#171716] py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          {/* Toolbar: Dietary Filters + Single / All View Toggle */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 mb-10 border-b border-[#171716]/12">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter menu by dietary preference">
              <span className="font-sans text-[13.5px] font-semibold uppercase tracking-[0.14em] text-[#5C4C39] mr-1.5">
                Filter:
              </span>
              {DIETARY_FILTERS.map((opt) => {
                const active = dietaryFilter === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDietaryFilter(opt.code)}
                    className={`px-3.5 py-2 min-h-[42px] rounded-md font-sans text-[14px] font-medium whitespace-nowrap transition-colors border cursor-pointer ${
                      active
                        ? 'bg-[#171716] text-[#F1EBDD] border-[#171716]'
                        : 'bg-transparent text-[#342F29] border-[#171716]/25 hover:border-[#8C522B] hover:text-[#171716]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                aria-pressed={viewMode === 'single'}
                onClick={() => setViewMode('single')}
                className={`px-3.5 py-2 min-h-[42px] rounded-md font-sans text-[14px] font-medium whitespace-nowrap transition-colors border cursor-pointer ${
                  viewMode === 'single'
                    ? 'bg-[#8C522B] text-[#F1EBDD] border-[#8C522B]'
                    : 'bg-transparent text-[#342F29] border-[#171716]/25 hover:border-[#8C522B]'
                }`}
              >
                Selected Category
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'all'}
                onClick={() => setViewMode('all')}
                className={`px-3.5 py-2 min-h-[42px] rounded-md font-sans text-[14px] font-medium whitespace-nowrap transition-colors border cursor-pointer ${
                  viewMode === 'all'
                    ? 'bg-[#8C522B] text-[#F1EBDD] border-[#8C522B]'
                    : 'bg-transparent text-[#342F29] border-[#171716]/25 hover:border-[#8C522B]'
                }`}
              >
                View All 10
              </button>
            </div>
          </div>

          {/* Animated Category Panel(s) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={viewMode === 'all' ? 'all-categories' : activeCategory.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-16 sm:space-y-20"
            >
              {visibleCategories.map((category) => {
                const items = filterItems(category);

                return (
                  <div
                    key={category.id}
                    id={`panel-${category.id}`}
                    role={viewMode === 'single' ? 'tabpanel' : undefined}
                    aria-labelledby={`tab-${category.id}`}
                    className="scroll-mt-40"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                      {/* Left Column: Category Title & Contained Provided Image */}
                      <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-[176px]">
                        <div>
                          <div className="flex items-center gap-3 mb-2.5">
                            <span className="h-px w-8 bg-[#B87549]/75 shrink-0" aria-hidden="true" />
                            <span className="font-sans text-[13.5px] font-medium uppercase tracking-[0.18em] text-[#8C522B]">
                              {category.subtitle}
                            </span>
                          </div>
                          <h2 className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-medium text-[#171716] leading-[1.15]">
                            {category.name}
                          </h2>
                          <p className="font-sans text-[16.5px] leading-[1.68] text-[#403B34] mt-3">
                            {category.description}
                          </p>
                        </div>

                        <figure className="max-w-[380px]">
                          <RestaurantImage
                            imageKey={category.imageKey}
                            containerClassName="rounded-xl shadow-[0_14px_34px_rgba(23,23,22,0.14)]"
                            aspectClassOverride={
                              category.imageKey === 'redWine' ? 'aspect-[4/4.6]' : undefined
                            }
                          />
                          <figcaption className="mt-2.5 font-sans text-[14.5px] text-[#524B42]">
                            {category.imageCaption} · Sample representation
                          </figcaption>
                        </figure>
                      </div>

                      {/* Right Column: Clean Editorial Menu Items List */}
                      <div className="lg:col-span-8">
                        {items.length === 0 ? (
                          <div className="py-12 px-6 rounded-xl border border-[#171716]/12 bg-[#E8E0CE]/60 text-center">
                            <p className="font-serif text-[22px] text-[#171716]">
                              No {DIETARY_LEGEND[dietaryFilter as DietaryCode]} items in{' '}
                              {category.name}
                            </p>
                            <p className="font-sans text-[15.5px] text-[#4A453E] mt-2">
                              Reset the dietary filter to see all {category.items.length} sample
                              dishes in this category.
                            </p>
                            <button
                              type="button"
                              onClick={() => setDietaryFilter('ALL')}
                              className="mt-5 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#171716] text-[#F1EBDD] font-sans text-[14.5px] font-medium hover:bg-[#9A5E35] transition-colors cursor-pointer"
                            >
                              Show All Items
                            </button>
                          </div>
                        ) : (
                          <ul className="divide-y divide-[#171716]/14 border-y border-[#171716]/14">
                            {items.map((item) => (
                              <li key={item.id} className="py-6 first:pt-5 last:pb-5">
                                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6">
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                    <h3 className="font-serif text-[22px] sm:text-[24px] font-medium text-[#171716] leading-snug">
                                      {item.name}
                                    </h3>
                                    {item.featured && (
                                      <span className="inline-flex items-center gap-1 font-sans text-[13.5px] font-semibold uppercase tracking-[0.12em] text-[#8C522B]">
                                        <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                                        Signature
                                      </span>
                                    )}
                                  </div>
                                  <span className="font-sans text-[18px] font-semibold text-[#171716] tabular-nums shrink-0">
                                    ${item.price}
                                  </span>
                                </div>

                                <p className="font-sans text-[16.5px] leading-[1.68] text-[#3B362F] mt-2 max-w-[68ch]">
                                  {item.description}
                                </p>

                                {(item.dietary?.length || item.pairingNote) && (
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2.5 text-[14px] font-sans text-[#5C4C39]">
                                    {item.dietary && item.dietary.length > 0 && (
                                      <span className="font-semibold tracking-[0.06em] uppercase">
                                        {item.dietary.join(' · ')}
                                      </span>
                                    )}
                                    {item.dietary?.length && item.pairingNote && (
                                      <span aria-hidden="true">/</span>
                                    )}
                                    {item.pairingNote && (
                                      <span className="italic">{item.pairingNote}</span>
                                    )}
                                  </div>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="mt-6 lg:hidden">
                          <a
                            href="#menu-categories"
                            className="inline-flex items-center gap-2 font-sans text-[14.5px] font-semibold text-[#8C522B] hover:text-[#171716] transition-colors py-2 min-h-[44px]"
                          >
                            Change Menu Category
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Dietary Key & Demonstration Disclaimer */}
          <div className="mt-16 pt-8 border-t border-[#171716]/14 flex flex-col md:flex-row md:items-baseline justify-between gap-6 text-[14.5px] text-[#403B34]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-semibold text-[#171716] uppercase tracking-[0.12em] text-[13.5px]">
                Dietary Key:
              </span>
              {(Object.entries(DIETARY_LEGEND) as Array<[DietaryCode, string]>).map(
                ([code, meaning]) => (
                  <span key={code}>
                    <strong className="text-[#171716] font-semibold">{code}</strong> — {meaning}
                  </span>
                )
              )}
            </div>
            <p className="text-[14px] leading-relaxed text-[#524B42] md:text-right max-w-md">
              All items, descriptions, and prices are fictional demonstration data for concept
              review only.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA to Our Story, Private Dining & Reservations */}
      <section className="bg-[#171716] text-[#F1EBDD] py-16 sm:py-20 border-t border-[#F1EBDD]/10">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-6 text-center">
          <SectionHeading
            eyebrow="Continue Exploring"
            title="Experience the Dining Room"
            subtitle="Explore Our Story, browse Private Dining sample packages, or try our interactive Reservations demonstration—all ready to visit now."
            theme="dark"
            align="center"
          />
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mt-8">
            <Link
              to={ROUTES.reservations}
              className="btn-copper w-full sm:w-auto inline-flex items-center justify-center gap-2 font-sans text-[15px] font-semibold px-7 py-3.5 rounded-[10px] min-h-[48px]"
            >
              Reserve a Table (Demo)
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to={ROUTES.privateDining}
              className="w-full sm:w-auto inline-flex items-center justify-center font-sans text-[15px] font-medium px-7 py-3.5 rounded-[10px] border border-[#F1EBDD]/40 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#C6A46B] transition-colors min-h-[48px]"
            >
              Private Dining
            </Link>
            <Link
              to={ROUTES.ourStory}
              className="w-full sm:w-auto inline-flex items-center justify-center font-sans text-[15px] font-medium px-7 py-3.5 rounded-[10px] border border-[#F1EBDD]/40 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#C6A46B] transition-colors min-h-[48px]"
            >
              Our Story
            </Link>
            <Link
              to={ROUTES.home}
              className="w-full sm:w-auto inline-flex items-center justify-center font-sans text-[15px] font-medium px-7 py-3.5 rounded-[10px] border border-[#F1EBDD]/25 text-[#D8D2C6] hover:border-[#C6A46B] hover:text-[#C6A46B] transition-colors min-h-[48px]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
