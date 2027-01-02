import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Clock, MapPin, Phone } from 'lucide-react';
import { IMAGES, type ImageKey } from '../data/images';
import { RESTAURANT_CONFIG, ROUTES } from '../data/restaurant';
import { RestaurantImage } from '../components/RestaurantImage';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal, Reveal } from '../components/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface SignatureCardData {
  title: string;
  categoryLabel: string;
  categorySlug: string;
  price: string;
  description: string;
  imageKey: ImageKey;
}

const SIGNATURE_DISHES: SignatureCardData[] = [
  {
    title: '16 oz Bone-In Hearth Ribeye',
    categoryLabel: 'Wood-Fired Steaks',
    categorySlug: 'wood-fired-steaks',
    price: '$58',
    description:
      'Dry-aged prime ribeye flame-seared over white oak coals, rested with smoked rosemary butter and flaky sea salt.',
    imageKey: 'steak',
  },
  {
    title: 'Hearth-Roasted Atlantic Salmon',
    categoryLabel: 'Seafood',
    categorySlug: 'seafood',
    price: '$39',
    description:
      'Crispy-skinned fillet over creamy lemon-herb risotto with charred asparagus spears, blistered tomatoes, and microgreens.',
    imageKey: 'salmon',
  },
  {
    title: 'Smoked Oak Old Fashioned',
    categoryLabel: 'Signature Cocktails',
    categorySlug: 'signature-cocktails',
    price: '$18',
    description:
      'Small-batch rye whiskey, demerara, aromatic bitters, torched white-oak smoke, Luxardo cherry, and fresh orange peel.',
    imageKey: 'cocktail',
  },
];

const CHEF_SELECTIONS = [
  {
    name: '32 oz Ember Tomahawk for Two',
    categorySlug: 'wood-fired-steaks',
    price: '$118',
    note: 'Carved tableside with bone marrow butter and hearth salts.',
  },
  {
    name: 'Seared Diver Scallops',
    categorySlug: 'seafood',
    price: '$44',
    note: 'Smoked sweet-corn purée, crisp pancetta, and chive blossom oil.',
  },
  {
    name: 'Hearth-Roasted Half Chicken',
    categorySlug: 'main-courses',
    price: '$34',
    note: 'Crisp under brick over oak coals with parsnip purée and lemon jus.',
  },
  {
    name: 'Berry Compote Cheesecake',
    categorySlug: 'desserts',
    price: '$14',
    note: 'Vanilla bean custard draped in ruby berry reduction and fresh mint.',
  },
];

const PHILOSOPHY_PILLARS = [
  {
    index: '01',
    title: 'Seasoned White Oak & Hickory',
    body: 'Our hearth burns split hardwood chosen for steady radiant heat and clean aromatics—giving cuts, vegetables, and flatbreads a measured smoky depth without overpowering the ingredient.',
  },
  {
    index: '02',
    title: 'Regional Harvest & Pasture Cuts',
    body: 'Sample menus celebrate small-farm produce, pasture-raised proteins, and coastal catches rotated with the seasons so every plate tastes anchored to its moment.',
  },
  {
    index: '03',
    title: 'Scratch Kitchen & Cellar Bar',
    body: 'Stocks, reductions, sourdough loaves, pastry compotes, and cocktail syrups are built from scratch each day to pair seamlessly across dinner and late-evening drinks.',
  },
];

const GALLERY_PREVIEW: { imageKey: ImageKey; label: string; category: string }[] = [
  { imageKey: 'steak', label: 'Oak-Fired Ribeye', category: 'Hearth' },
  { imageKey: 'cheesecake', label: 'Berry Cheesecake', category: 'Pastry' },
  { imageKey: 'cocktail', label: 'Smoked Old Fashioned', category: 'Bar' },
  { imageKey: 'salad', label: 'Harvest Greens', category: 'Kitchen' },
  { imageKey: 'soup', label: 'Heirloom Tomato Bisque', category: 'Starters' },
  { imageKey: 'redWine', label: 'Cellar Red Pour', category: 'Wine' },
];

export function HomePage() {
  useDocumentMeta({
    title: 'EMBER & OAK – Contemporary Open-Flame Dining',
    description:
      'Explore EMBER & OAK, a fictional contemporary American restaurant concept featuring wood-fired cuisine, signature cocktails, and warm hearth hospitality.',
    canonicalPath: ROUTES.home,
  });

  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '12%']);
  const heroContentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, prefersReduced ? 1 : 0.2]);

  const scrollToSignature = () => {
    const el = document.getElementById('signature-dishes');
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="bg-[#10100F] text-[#F1EBDD]">
      {/* 1. HERO — Phone shows full chandelier + fireplace + oak emblem proportionally; md+ preserves exact full-bleed approved mockup */}
      <section
        ref={heroRef}
        aria-label="EMBER & OAK Hero"
        className="relative h-[71svh] min-h-[540px] md:h-auto md:min-h-[71vh] lg:min-h-[71vh] flex flex-col justify-between overflow-hidden bg-[#10100F]"
      >
        {/* Desktop & Tablet Full-Bleed Background Photo (approved mockup) */}
        <motion.div
          style={{ y: heroBgY }}
          className="hidden md:block absolute inset-0 -top-6 -bottom-10 pointer-events-none"
        >
          <img
            src={IMAGES.diningRoom.src}
            alt={IMAGES.diningRoom.alt}
            width={IMAGES.diningRoom.width}
            height={IMAGES.diningRoom.height}
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[68%_42%] lg:object-[60%_42%] scale-[1.02]"
          />
          {/* Left-heavy warm charcoal scrim matching approved mockup readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#10100F]/94 via-[#10100F]/70 to-[#10100F]/24"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#10100F]/90 via-transparent to-[#10100F]/55"
          />
        </motion.div>

        {/* Top Spacer matching fixed header */}
        <div className="h-[64px] sm:h-[86px] shrink-0" aria-hidden="true" />

        {/* Phone Hero Image Band — Proportional frame keeping circular chandelier, stone fireplace, oak emblem, and candles clearly visible */}
        <div className="md:hidden relative w-full bg-[#10100F]">
          <div className="relative w-full aspect-[628/300] overflow-hidden">
            <img
              src={IMAGES.diningRoom.src}
              alt={IMAGES.diningRoom.alt}
              width={IMAGES.diningRoom.width}
              height={IMAGES.diningRoom.height}
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_46%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#10100F] via-[#10100F]/12 to-[#10100F]/35"
            />
          </div>
        </div>

        {/* Hero Copy Block */}
        <motion.div
          style={{ opacity: heroContentOpacity }}
          className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-6 lg:px-10 -mt-5 md:mt-auto pt-2 pb-4 md:py-10 lg:py-12 md:my-auto"
        >
          <div className="max-w-[650px]">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4 mb-3 sm:mb-6"
            >
              <span className="h-px w-10 sm:w-12 bg-[#C6A46B]/85 shrink-0" aria-hidden="true" />
              <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.22em] text-[#D4B47B]">
                {RESTAURANT_CONFIG.descriptor}
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-medium text-[#F1EBDD] leading-[1.04] tracking-[-0.02em] text-[clamp(2.15rem,9vw,2.55rem)] sm:text-[clamp(2.55rem,6.4vw,5.4rem)]"
            >
              Where Fire
              <br />
              Meets Flavor<span className="text-[#C6A46B]">.</span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-[15.5px] sm:text-[19px] leading-[1.55] sm:leading-[1.65] text-[#ECE6DA] mt-3.5 sm:mt-6 max-w-[520px]"
            >
              Contemporary American cooking over open flame, crafted cocktails, and a dining room
              made for lingering.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-row items-stretch sm:items-center gap-3 sm:gap-4 mt-5 sm:mt-10"
            >
              <Link
                to={ROUTES.menu}
                className="btn-copper inline-flex items-center justify-center gap-2 font-sans text-[14px] sm:text-[16px] font-semibold px-4 sm:px-7 py-3 sm:py-3.5 flex-1 sm:flex-none rounded-[10px] min-h-[50px] whitespace-nowrap"
              >
                Explore Our Menu
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTES.reservations}
                className="inline-flex items-center justify-center font-sans text-[14px] sm:text-[16px] font-medium px-4 sm:px-7 py-3 sm:py-3.5 flex-1 sm:flex-none rounded-[10px] border border-[#F1EBDD]/65 bg-[#10100F]/60 backdrop-blur-sm text-[#F1EBDD] hover:border-[#C6A46B] hover:bg-[#171716]/85 hover:text-[#F8F3E8] transition-colors min-h-[50px] whitespace-nowrap"
              >
                Reserve a Table
              </Link>
            </motion.div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="font-sans text-[13px] sm:text-[14px] text-[#D2CBC0] mt-3.5 sm:mt-5 tracking-[0.01em]"
            >
              Demonstration concept · Fictional restaurant &amp; sample menu
            </motion.p>
          </div>
        </motion.div>

        {/* Bottom-Center Scroll Indicator */}
        <div className="relative z-10 hidden sm:flex justify-center pb-5 sm:pb-6">
          <button
            type="button"
            onClick={scrollToSignature}
            aria-label="Scroll to Signature Dishes"
            className="group flex flex-col items-center gap-2 text-[#EFEAE0] hover:text-[#D4B47B] transition-colors py-1 px-4 cursor-pointer"
          >
            <span
              className="w-px h-9 sm:h-12 bg-gradient-to-b from-transparent via-[#F1EBDD]/75 to-[#C6A46B]"
              aria-hidden="true"
            />
            <span className="font-sans text-[13px] font-medium uppercase tracking-[0.24em]">
              Scroll
            </span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </motion.span>
          </button>
        </div>
      </section>

      {/* 2. SIGNATURE DISHES — Warm Cream surface directly below Hero (Approved Mockup) */}
      <section
        id="signature-dishes"
        aria-labelledby="signature-heading"
        className="bg-[#F1EBDD] text-[#171716] py-20 sm:py-24 lg:py-28 scroll-mt-20"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Signature Dishes"
              title="From the Fire"
              subtitle="Three house favorites that define our open-flame kitchen and walnut bar."
              theme="light"
              align="center"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9 mt-12 sm:mt-14">
            {SIGNATURE_DISHES.map((dish, idx) => (
              <Reveal key={dish.title} delay={idx * 0.08} className="flex flex-col">
                <Link
                  to={`${ROUTES.menu}?category=${encodeURIComponent(dish.categorySlug)}`}
                  className="group flex flex-col h-full rounded-xl focus-visible:outline-2 focus-visible:outline-[#9A5E35]"
                >
                  <RestaurantImage
                    imageKey={dish.imageKey}
                    hoverZoom
                    aspectClassOverride="aspect-[6/5]"
                    containerClassName="rounded-xl shadow-[0_14px_34px_rgba(23,23,22,0.14)]"
                  />
                  <div className="pt-5 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-3 text-[13.5px] font-sans text-[#8C522B] font-semibold tracking-[0.06em] uppercase">
                      <span>{dish.categoryLabel}</span>
                      <span className="tabular-nums text-[16px] text-[#171716] font-semibold normal-case tracking-normal">
                        {dish.price}
                      </span>
                    </div>
                    <h3 className="font-serif text-[23px] lg:text-[25px] font-medium text-[#171716] leading-snug mt-2 group-hover:text-[#9A5E35] transition-colors">
                      {dish.title}
                    </h3>
                    <p className="font-sans text-[16px] leading-[1.65] text-[#443F38] mt-2.5 flex-1">
                      {dish.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 font-sans text-[15px] font-semibold text-[#8E532B] mt-4 group-hover:gap-2.5 transition-all">
                      View in Menu
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTRODUCTION & FEATURED CULINARY EXPERIENCE (Deep Charcoal #171716) */}
      <section
        aria-labelledby="intro-heading"
        className="bg-[#171716] text-[#F1EBDD] py-20 sm:py-24 lg:py-28 border-t border-[#F1EBDD]/5"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Narrative */}
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-[#C6A46B]/70" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
                  The Hearth &amp; Table
                </span>
              </div>
              <h2
                id="intro-heading"
                className="font-serif text-[clamp(2rem,3.3vw,3.1rem)] font-medium leading-[1.15] text-[#F1EBDD]"
              >
                Built around live coals, honest craft, and unhurried evenings.
              </h2>
              <p className="font-sans text-[17px] leading-[1.75] text-[#CBC4B8]">
                EMBER &amp; OAK brings together the warmth of a neighborhood supper house and the
                precision of a contemporary American wood-fired kitchen. From slow-simmered heirloom
                soups and bright harvest greens to prime steaks blistered over white oak, every
                plate is designed to anchor conversation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-[#F1EBDD]/12">
                <div>
                  <p className="font-serif text-[28px] text-[#C6A46B] tabular-nums leading-none">
                    10
                  </p>
                  <p className="font-sans text-[14.5px] text-[#CFC9BC] mt-2">
                    Sample menu sections spanning grill, sea, &amp; bar
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[28px] text-[#C6A46B] tabular-nums leading-none">
                    32 Days
                  </p>
                  <p className="font-sans text-[14.5px] text-[#CFC9BC] mt-2">
                    Dry-aged prime ribeye program (sample concept)
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[28px] text-[#C6A46B] leading-none">Oak</p>
                  <p className="font-sans text-[14.5px] text-[#CFC9BC] mt-2">
                    Hardwood hearth fueling dinner nightly
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to={ROUTES.ourStory}
                  className="inline-flex items-center gap-2 font-sans text-[15.5px] font-medium text-[#C6A46B] hover:text-[#DFBC81] transition-colors group py-2"
                >
                  Read Our Story
                  <ArrowRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>

            {/* Offset Culinary Diptych — Soup & Salad (cleanly cropped!) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-start">
              <ImageReveal className="sm:col-span-7">
                <figure className="group">
                  <RestaurantImage
                    imageKey="soup"
                    hoverZoom
                    containerClassName="rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.4)] border border-[#F1EBDD]/10"
                  />
                  <figcaption className="mt-3 font-sans text-[14.5px] text-[#C4BDB0]">
                    Roasted Heirloom Tomato Bisque with charred sourdough
                  </figcaption>
                </figure>
              </ImageReveal>

              <ImageReveal delay={0.12} className="sm:col-span-5 sm:mt-16">
                <figure className="group">
                  <RestaurantImage
                    imageKey="salad"
                    hoverZoom
                    containerClassName="rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.4)] border border-[#F1EBDD]/10"
                  />
                  <figcaption className="mt-3 font-sans text-[14.5px] text-[#C4BDB0]">
                    Harvest Greens &amp; whipped goat cheese
                  </figcaption>
                </figure>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CHEF'S SELECTIONS (Warm Black #10100F) */}
      <section
        aria-labelledby="chef-heading"
        className="bg-[#10100F] text-[#F1EBDD] py-20 sm:py-24 lg:py-28 border-t border-[#F1EBDD]/8"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Chef Image kept cleanly contained near native ratio for crispness */}
            <ImageReveal className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="w-full max-w-[390px]">
                <figure className="group">
                  <RestaurantImage
                    imageKey="chef"
                    hoverZoom
                    containerClassName="rounded-xl border border-[#C6A46B]/25 shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
                  />
                  <figcaption className="mt-3.5 text-[14.5px] text-[#C4BDB0] font-sans">
                    Live pan-searing and oak finishing at the pass
                  </figcaption>
                </figure>
              </div>
            </ImageReveal>

            {/* Editorial Selections Ledger */}
            <Reveal className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-3.5">
                <span className="h-px w-10 bg-[#C6A46B]/70" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
                  Chef&apos;s Selections
                </span>
              </div>
              <h2
                id="chef-heading"
                className="font-serif text-[clamp(2rem,3.3vw,3rem)] font-medium text-[#F1EBDD] leading-[1.15]"
              >
                Evening Highlights from the Pass
              </h2>
              <p className="font-sans text-[16.5px] leading-[1.7] text-[#C4BDB0] mt-4 max-w-xl">
                Curated demonstration dishes balancing deep open-flame sear with bright coastal and
                orchard finishes.
              </p>

              <ul className="mt-8 divide-y divide-[#F1EBDD]/12 border-y border-[#F1EBDD]/12">
                {CHEF_SELECTIONS.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={`${ROUTES.menu}?category=${encodeURIComponent(item.categorySlug)}`}
                      className="group flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 py-5 hover:bg-[#171716]/60 px-2 -mx-2 rounded-lg transition-colors"
                    >
                      <div className="min-w-0">
                        <h3 className="font-serif text-[21px] sm:text-[22px] text-[#F1EBDD] group-hover:text-[#C6A46B] transition-colors">
                          {item.name}
                        </h3>
                        <p className="font-sans text-[15.5px] text-[#B8B2A6] mt-1">{item.note}</p>
                      </div>
                      <span className="font-sans text-[16px] font-semibold text-[#C6A46B] tabular-nums shrink-0 sm:ml-6">
                        {item.price}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  to={ROUTES.menu}
                  className="btn-copper inline-flex items-center justify-center gap-2 font-sans text-[15px] font-semibold px-7 py-3.5 rounded-[10px] min-h-[48px]"
                >
                  Explore Full Sample Menu
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. ATMOSPHERE & SPACES (Warm Cream #F1EBDD) — Exterior, Booth, Dining Room, Wine */}
      <section
        aria-labelledby="atmosphere-heading"
        className="bg-[#F1EBDD] text-[#171716] py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Atmosphere & Interiors"
              title="Made for Long Evenings"
              subtitle="From dusk arrival beneath illuminated stone to tufted leather booths along the wine wall, every corner balances warmth and poise."
              theme="light"
              align="left"
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 mt-12 items-start">
            {/* Large Exterior Frame */}
            <ImageReveal className="lg:col-span-7">
              <figure className="group">
                <RestaurantImage
                  imageKey="exterior"
                  hoverZoom
                  containerClassName="rounded-xl shadow-[0_16px_38px_rgba(23,23,22,0.14)]"
                />
                <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <span className="font-serif text-[21px] text-[#171716]">Evening Arrival</span>
                  <span className="font-sans text-[14px] text-[#5C554C]">
                    Stacked stone facade &amp; warm dusk entrance
                  </span>
                </figcaption>
              </figure>
            </ImageReveal>

            {/* Stacked Wine-Wall Booth + Wine Glass & Hearth Detail */}
              <ImageReveal delay={0.08} className="lg:col-span-5">
                <figure className="group">
                  <RestaurantImage
                    imageKey="booth"
                    hoverZoom
                    containerClassName="rounded-xl shadow-[0_14px_32px_rgba(23,23,22,0.13)]"
                  />
                  <figcaption className="mt-3.5">
                    <span className="font-serif text-[20px] text-[#171716] block">
                      Wine-Wall Booths
                    </span>
                    <span className="font-sans text-[14.5px] text-[#5C554C]">
                      Intimate cognac leather seating lit by pillar candles.
                    </span>
                  </figcaption>
                </figure>
              </ImageReveal>

          </div>

          {/* Balanced Second Row: Wine Glass, Cellar & Hearth, Dining Room */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-8 mt-8 lg:mt-10 items-center">
                <ImageReveal delay={0.14} className="md:col-span-4 lg:col-span-3">
                  <figure className="group">
                    <RestaurantImage
                      imageKey="redWine"
                      hoverZoom
                      containerClassName="rounded-xl shadow-[0_12px_28px_rgba(23,23,22,0.14)]"
                    />
                  </figure>
                </ImageReveal>
                <Reveal delay={0.18} className="md:col-span-8 lg:col-span-4 flex flex-col justify-center">
                  <p className="font-sans text-[13.5px] font-medium uppercase tracking-[0.18em] text-[#8C522B]">
                    The Cellar &amp; Hearth
                  </p>
                  <h3 className="font-serif text-[21px] text-[#171716] mt-1.5 leading-snug">
                    Candlelit Main Room &amp; Curated Pours
                  </h3>
                  <p className="font-sans text-[15px] leading-[1.65] text-[#443F38] mt-2">
                    Enjoy structured reds and small-batch cocktails steps from our stone fireplace
                    dining room.
                  </p>
                  </Reveal>
            <ImageReveal delay={0.22} className="md:col-span-12 lg:col-span-5">
              <figure className="group">
                    <RestaurantImage
                      imageKey="diningRoom"
                      hoverZoom
                      containerClassName="rounded-lg"
                      altOverride="Main dining room stone fireplace seating detail."
                    />
              </figure>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 6. FOOD PHILOSOPHY & SOURCING (Dark Slate #292825) */}
      <section
        aria-labelledby="philosophy-heading"
        className="bg-[#292825] text-[#F1EBDD] py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Food Philosophy"
              title="Discipline Over Fire, Respect for Ingredients"
              subtitle="Our fictional culinary philosophy pairs simple seasonal sourcing with patient wood-fire technique."
              theme="dark"
              align="center"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 mt-14 sm:mt-16 pt-10 border-t border-[#F1EBDD]/15">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.index} delay={idx * 0.08}>
                <span className="font-serif text-[32px] text-[#C6A46B] leading-none tabular-nums block">
                  {pillar.index}.
                </span>
                <h3 className="font-serif text-[23px] font-medium text-[#F1EBDD] mt-4 leading-snug">
                  {pillar.title}
                </h3>
                <p className="font-sans text-[16px] leading-[1.72] text-[#D1CBBF] mt-3">
                  {pillar.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GUEST EXPERIENCE & SWEET FINISH (Warm Cream #F1EBDD) */}
      <section
        aria-labelledby="experience-heading"
        className="bg-[#F1EBDD] text-[#171716] py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <Reveal className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-[#B87549]/70" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#8C522B]">
                  Guest Experience
                </span>
              </div>
              <h2
                id="experience-heading"
                className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-medium text-[#171716] leading-[1.2]"
              >
                Unhurried hospitality from the first pour to the final slice.
              </h2>
              <blockquote className="font-serif italic text-[21px] sm:text-[23px] leading-[1.55] text-[#2F2B25] pt-2">
                &ldquo;A great evening rarely rushes. We picture warm stone underfoot, glowing
                amber glassware, attentive conversation, and plates crafted to be remembered long
                after the last ember cools.&rdquo;
              </blockquote>
              <p className="font-sans text-[14.5px] font-medium text-[#6B5A45]">
                Concept Hospitality Note · Fictional Brand Narrative (No fabricated customer reviews)
              </p>
            </Reveal>

            <ImageReveal className="lg:col-span-5">
              <figure className="group">
                <RestaurantImage
                  imageKey="cheesecake"
                  hoverZoom
                  containerClassName="rounded-xl shadow-[0_16px_38px_rgba(23,23,22,0.16)]"
                />
                <figcaption className="mt-3.5 font-sans text-[14.5px] text-[#5C554C]">
                  House Berry Compote Cheesecake · Desserts Menu
                </figcaption>
              </figure>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 8. PRIVATE DINING PROMOTION (Deep Charcoal #171716) */}
      <section
        aria-labelledby="private-dining-heading"
        className="bg-[#171716] text-[#F1EBDD] py-20 sm:py-24 border-t border-[#F1EBDD]/8"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-[#C6A46B]/70" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
                  Private Dining &amp; Gatherings
                </span>
              </div>
              <h2
                id="private-dining-heading"
                className="font-serif text-[clamp(2rem,3.2vw,2.9rem)] font-medium leading-[1.16] text-[#F1EBDD]"
              >
                Host intimate dinners, milestones, and cellar evenings.
              </h2>
              <p className="font-sans text-[16.5px] leading-[1.72] text-[#D2CBC0] max-w-2xl">
                Explore dedicated private dining spaces, sample event packages, and custom
                family-style hearth menus on our Private Dining &amp; Events page.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to={ROUTES.privateDining}
                  className="inline-flex items-center justify-center gap-2 font-sans text-[15.5px] font-semibold px-6 py-3 rounded-[10px] border border-[#C6A46B]/75 text-[#F1EBDD] hover:bg-[#C6A46B] hover:text-[#10100F] transition-colors min-h-[48px]"
                >
                  Explore Private Dining
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <span className="font-sans text-[14.5px] text-[#C4BDB0]">
                  Sample concept · Demo inquiries only
                </span>
              </div>
            </Reveal>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4 sm:gap-5 border-t lg:border-t-0 lg:border-l border-[#F1EBDD]/12 pt-8 lg:pt-0 lg:pl-12">
              <div className="space-y-1">
                <p className="font-serif text-[32px] text-[#C6A46B] tabular-nums leading-none">12–24</p>
                <p className="font-sans text-[14.5px] text-[#CFC8BC]">Sample Room Capacity</p>
              </div>
              <div className="space-y-1">
                <p className="font-serif text-[32px] text-[#C6A46B] tabular-nums leading-none">3–4</p>
                <p className="font-sans text-[14.5px] text-[#CFC8BC]">Seasonal Tasting Courses</p>
              </div>
              <div className="col-span-2 pt-4 border-t border-[#F1EBDD]/10">
                <p className="font-sans text-[14.5px] text-[#B8B2A6] leading-relaxed">
                  Capacity figures are concept placeholders illustrating the Private Dining &amp;
                  Events page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. GALLERY PREVIEW (Warm Black #10100F — individual images only, NO collage) */}
      <section
        aria-labelledby="gallery-preview-heading"
        className="bg-[#10100F] text-[#F1EBDD] py-20 sm:py-24 lg:py-28 border-t border-[#F1EBDD]/8"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <Reveal>
              <SectionHeading
                eyebrow="Gallery Preview"
                title="Captured Around the Flame"
                subtitle="Individual frames from the dining room, hearth kitchen, and cocktail bar."
                theme="dark"
                align="left"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to={ROUTES.gallery}
                className="inline-flex items-center gap-2 font-sans text-[15px] font-medium text-[#C6A46B] hover:text-[#DFBC81] transition-colors py-2 whitespace-nowrap shrink-0"
              >
                Explore Full Gallery
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {GALLERY_PREVIEW.map((item, idx) => (
              <Reveal key={item.imageKey} delay={idx * 0.06}>
                <Link
                  to={ROUTES.gallery}
                  className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-[#C6A46B]"
                >
                  <RestaurantImage
                    imageKey={item.imageKey}
                    hoverZoom
                    aspectClassOverride={item.imageKey === 'redWine' ? 'aspect-[4/3]' : undefined}
                    containerClassName="rounded-xl border border-[#F1EBDD]/10"
                  />
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="font-serif text-[19px] text-[#F1EBDD] group-hover:text-[#C6A46B] transition-colors">
                      {item.label}
                    </span>
                    <span className="font-sans text-[13.5px] text-[#C4BDB0] uppercase tracking-[0.14em]">
                      {item.category}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. RESERVATION CALL TO ACTION (Demo Only) */}
      <section
        aria-labelledby="reserve-cta-heading"
        className="bg-[#292825] text-[#F1EBDD] py-20 sm:py-24 border-t border-[#C6A46B]/20"
      >
        <div className="max-w-[900px] mx-auto px-5 sm:px-6 text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="h-px w-10 bg-[#C6A46B]/75" aria-hidden="true" />
              <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
                Reservations
              </span>
              <span className="h-px w-10 bg-[#C6A46B]/75" aria-hidden="true" />
            </div>
            <h2
              id="reserve-cta-heading"
              className="font-serif text-[clamp(2.1rem,3.6vw,3.3rem)] font-medium leading-[1.15] text-[#F1EBDD]"
            >
              Join Us by the Hearth
            </h2>
            <p className="font-sans text-[17px] leading-[1.7] text-[#D8D2C6] mt-4 max-w-2xl mx-auto">
              This website is a demonstration showcase only—live table bookings are not active and
              no real reservations can be placed. Explore our interactive Reservations demo or
              browse the menu today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">
              <Link
                to={ROUTES.reservations}
                className="btn-copper w-full sm:w-auto inline-flex items-center justify-center gap-2 font-sans text-[15.5px] font-semibold px-8 py-3.5 rounded-[10px] min-h-[50px]"
              >
                Reserve a Table (Demo)
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTES.menu}
                className="w-full sm:w-auto inline-flex items-center justify-center font-sans text-[15.5px] font-medium px-8 py-3.5 rounded-[10px] border border-[#F1EBDD]/45 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#C6A46B] transition-colors min-h-[50px]"
              >
                Browse Our Menu
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. LOCATION & OPENING HOURS (Warm Cream #F1EBDD — Demo Placeholder Data) */}
      <section
        aria-labelledby="visit-heading"
        className="bg-[#F1EBDD] text-[#171716] py-20 sm:py-24"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-[#B87549]/70" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#8C522B]">
                  Visit Information
                </span>
              </div>
              <h2
                id="visit-heading"
                className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-medium text-[#171716] leading-[1.15]"
              >
                Location &amp; Hours
              </h2>
              <p className="font-sans text-[15.5px] leading-[1.65] text-[#443F38]">
                All details below are clearly labeled demonstration placeholders. EMBER &amp; OAK
                is a fictional restaurant concept and is not an operating business.
              </p>

              <div className="space-y-4 pt-3 text-[16px] text-[#2A2622]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#9A5E35] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{RESTAURANT_CONFIG.location.street}</p>
                    <p>{RESTAURANT_CONFIG.location.cityStateZip}</p>
                    <p className="text-[14px] text-[#6B6155] mt-0.5">
                      {RESTAURANT_CONFIG.location.label}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 tabular-nums">
                  <Phone className="w-5 h-5 text-[#9A5E35] shrink-0" aria-hidden="true" />
                  <span>{RESTAURANT_CONFIG.location.phone} (Demo Placeholder)</span>
                </div>
                <p className="text-[14.5px] text-[#5C554C] pt-1">
                  {RESTAURANT_CONFIG.location.parkingNote}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="bg-[#E8E0CE]/70 border border-[#171716]/12 rounded-xl p-6 sm:p-8 lg:p-10">
                <div className="flex items-center gap-2.5 mb-6">
                  <Clock className="w-5 h-5 text-[#9A5E35]" aria-hidden="true" />
                  <h3 className="font-serif text-[24px] text-[#171716]">
                    Sample Opening Hours
                  </h3>
                </div>
                <dl className="divide-y divide-[#171716]/12">
                  {RESTAURANT_CONFIG.hours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 py-4"
                    >
                      <dt className="font-sans text-[16px] font-semibold text-[#171716]">
                        {entry.days}
                        <span className="block sm:inline sm:ml-2 font-normal text-[14px] text-[#5C554C]">
                          · {entry.service}
                        </span>
                      </dt>
                      <dd className="font-sans text-[16px] text-[#2B2723] tabular-nums shrink-0">
                        {entry.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 pt-5 border-t border-[#171716]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[14px] text-[#524B42]">
                    Demonstration schedule only — fictional sample hours.
                  </p>
                  <Link
                    to={ROUTES.contact}
                    className="inline-flex items-center gap-1.5 font-sans text-[15px] font-semibold text-[#8E532B] hover:text-[#171716] transition-colors shrink-0"
                  >
                    Contact &amp; Location
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
