import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/images';
import { CULINARY_PHILOSOPHY_PILLARS } from '../data/phase2';
import { ROUTES } from '../data/restaurant';
import { RestaurantImage } from '../components/RestaurantImage';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal, Reveal } from '../components/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function OurStoryPage() {
  useDocumentMeta({
    title: 'Our Story – EMBER & OAK Kitchen | Bar | Social',
    description:
      'Discover the fictional brand story, open-flame cooking craft, seasonal philosophy, and warm atmosphere behind the EMBER & OAK dining concept.',
    canonicalPath: ROUTES.ourStory,
  });

  return (
    <div className="bg-[#10100F] text-[#F1EBDD]">
      {/* 1. EDITORIAL HERO — Phone proportional band + md+ full-bleed dark overlay */}
      <section
        aria-label="Our Story Hero"
        className="relative md:min-h-[62vh] lg:min-h-[66vh] flex flex-col justify-between overflow-hidden bg-[#10100F]"
      >
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <img
            src={IMAGES.exterior.src}
            alt={IMAGES.exterior.alt}
            width={IMAGES.exterior.width}
            height={IMAGES.exterior.height}
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[70%_center] scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#10100F]/97 via-[#10100F]/86 to-[#10100F]/32"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#10100F]/90 via-transparent to-[#10100F]/65"
          />
        </div>

        {/* Fixed header clearance */}
        <div className="h-[76px] sm:h-[86px] shrink-0" aria-hidden="true" />

        {/* Phone Hero Image Band */}
        <div className="md:hidden relative w-full bg-[#10100F]">
          <div className="relative w-full aspect-[515/300] overflow-hidden">
            <img
              src={IMAGES.exterior.src}
              alt={IMAGES.exterior.alt}
              width={IMAGES.exterior.width}
              height={IMAGES.exterior.height}
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#10100F] via-[#10100F]/15 to-[#10100F]/35"
            />
          </div>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-6 lg:px-10 -mt-5 md:mt-0 pt-2 pb-12 md:py-20 lg:py-24 my-auto">
          <div className="max-w-[680px] md:bg-gradient-to-r md:from-[#10100F]/72 md:via-[#10100F]/48 md:to-transparent md:rounded-2xl md:p-8 md:-ml-8 [text-shadow:0_2px_18px_rgba(0,0,0,0.55)]">
            <div className="flex items-center gap-4 mb-4 sm:mb-5">
              <span className="h-px w-10 sm:w-12 bg-[#C6A46B]/85 shrink-0" aria-hidden="true" />
              <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.22em] text-[#D4B47B]">
                Our Story · Demonstration Brand
              </span>
            </div>
            <h1 className="font-serif font-medium text-[#F1EBDD] leading-[1.08] tracking-[-0.015em] text-[clamp(2.45rem,5.4vw,4.5rem)]">
              Rooted in Fire, Shaped by Gathering.
            </h1>
            <p className="font-sans text-[17px] sm:text-[19px] leading-[1.68] text-[#EAE4D9] mt-5 max-w-[56ch]">
              The story of EMBER &amp; OAK is a contemporary American dining concept built around
              one enduring idea: honest food cooked over hardwood coals tastes better when shared
              without hurry.
            </p>
            <p className="font-sans text-[14px] text-[#D4B47B] mt-4">
              Fictional concept notice: No real operating history, founding dates, awards, or real
              individuals are claimed here.
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE BEGINNING — Warm Cream Editorial Split */}
      <section
        aria-labelledby="beginning-heading"
        className="bg-[#F1EBDD] text-[#171716] py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-4 mb-3.5">
                <span className="h-px w-10 bg-[#B87549]/75 shrink-0" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#8C522B]">
                  The Beginning
                </span>
              </div>
              <h2
                id="beginning-heading"
                className="font-serif font-medium text-[#171716] text-[clamp(2rem,3.3vw,3rem)] leading-[1.16]"
              >
                Imagined around a single glowing hearth.
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-5 font-sans text-[17px] leading-[1.76] text-[#35302A]">
              <p>
                EMBER &amp; OAK began on paper as a study in warmth and restraint. Rather than
                chasing spectacle or fleeting trends, this fictional kitchen imagines what happens
                when a neighborhood gathering place centers its entire rhythm on an open wood-fired
                hearth.
              </p>
              <p>
                The name pairs the two quiet anchors of the room: <em>ember</em> for the patient,
                radiant glow that transforms raw ingredients at the pass, and <em>oak</em> for the
                hardwood fuel, walnut tables, and enduring sense of welcome intended to last well
                into the evening.
              </p>
              <p className="text-[15px] text-[#5C4C39] pt-2 border-t border-[#171716]/12">
                Note: EMBER &amp; OAK is an original fictional demonstration brand created to
                showcase modern restaurant storytelling and design.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. CULINARY PHILOSOPHY — Deep Charcoal */}
      <section
        aria-labelledby="story-philosophy-heading"
        className="bg-[#171716] text-[#F1EBDD] py-20 sm:py-24 lg:py-28 border-t border-[#F1EBDD]/8"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Culinary Philosophy"
              title="Three Quiet Standards at the Hearth"
              subtitle="Simple discipline guides every sample plate—from the wood stack to the last pour at the bar."
              theme="dark"
              align="center"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 mt-14 pt-10 border-t border-[#F1EBDD]/14">
            {CULINARY_PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.08}>
                <span className="font-serif text-[34px] text-[#D4B47B] tabular-nums leading-none block">
                  {pillar.number}.
                </span>
                <h3 className="font-serif text-[24px] font-medium text-[#F1EBDD] mt-4 leading-snug">
                  {pillar.title}
                </h3>
                <p className="font-sans text-[16.5px] leading-[1.72] text-[#D2CBC0] mt-3">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE ART OF COOKING OVER FIRE — Warm Black Asymmetric Split */}
      <section
        aria-labelledby="fire-art-heading"
        className="bg-[#10100F] text-[#F1EBDD] py-20 sm:py-24 lg:py-28 border-t border-[#F1EBDD]/8"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-[#C6A46B]/75 shrink-0" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
                  Live-Fire Craft
                </span>
              </div>
              <h2
                id="fire-art-heading"
                className="font-serif text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.16] text-[#F1EBDD]"
              >
                The Art of Cooking Over Flame
              </h2>
              <p className="font-sans text-[17px] leading-[1.74] text-[#D2CBC0]">
                Cooking over hardwood means listening, watching the glow shift from leaping flame
                to steady white ash, and adjusting height rather than turning a dial. Seared cuts
                rest beside gentle smoke while crisp herbs and flaky salt brighten every finish.
              </p>
              <p className="font-sans text-[17px] leading-[1.74] text-[#CBC4B8]">
                That same fire shapes the menu beyond steaks—caramelizing heirloom tomatoes for
                bisque, blistering cherry tomatoes and asparagus for coastal salmon, and lightly
                smoking rye cocktails at the bar.
              </p>
            </Reveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-start">
              <ImageReveal className="sm:col-span-7">
                <figure className="group">
                  <RestaurantImage
                    imageKey="steak"
                    hoverZoom
                    aspectClassOverride="aspect-[6/5]"
                    containerClassName="rounded-xl border border-[#F1EBDD]/12 shadow-[0_18px_44px_rgba(0,0,0,0.5)]"
                  />
                  <figcaption className="mt-3 font-sans text-[14.5px] text-[#C4BDB0]">
                    Prime ribeye finished over white oak embers
                  </figcaption>
                </figure>
              </ImageReveal>
              <ImageReveal delay={0.12} className="sm:col-span-5 sm:mt-14">
                <figure className="group">
                  <RestaurantImage
                    imageKey="salmon"
                    hoverZoom
                    aspectClassOverride="aspect-[6/5]"
                    containerClassName="rounded-xl border border-[#F1EBDD]/12 shadow-[0_18px_44px_rgba(0,0,0,0.5)]"
                  />
                  <figcaption className="mt-3 font-sans text-[14.5px] text-[#C4BDB0]">
                    Crisp hearth-roasted Atlantic salmon
                  </figcaption>
                </figure>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INGREDIENT QUALITY & SEASONAL INSPIRATION — Warm Cream */}
      <section
        aria-labelledby="seasonal-heading"
        className="bg-[#F1EBDD] text-[#171716] py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Cleanly cropped Soup & Salad */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start order-2 lg:order-1">
              <ImageReveal>
                <figure className="group">
                  <RestaurantImage
                    imageKey="soup"
                    hoverZoom
                    containerClassName="rounded-xl shadow-[0_14px_34px_rgba(23,23,22,0.14)]"
                  />
                  <figcaption className="mt-3 font-sans text-[14.5px] text-[#4E473F]">
                    Heirloom tomato bisque &amp; charred sourdough
                  </figcaption>
                </figure>
              </ImageReveal>
              <ImageReveal delay={0.1} className="sm:mt-10">
                <figure className="group">
                  <RestaurantImage
                    imageKey="salad"
                    hoverZoom
                    containerClassName="rounded-xl shadow-[0_14px_34px_rgba(23,23,22,0.14)]"
                  />
                  <figcaption className="mt-3 font-sans text-[14.5px] text-[#4E473F]">
                    Harvest greens with whipped goat cheese
                  </figcaption>
                </figure>
              </ImageReveal>
            </div>

            <Reveal className="lg:col-span-6 space-y-6 order-1 lg:order-2">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-[#B87549]/75 shrink-0" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#8C522B]">
                  Ingredients &amp; Seasons
                </span>
              </div>
              <h2
                id="seasonal-heading"
                className="font-serif text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.16] text-[#171716]"
              >
                Bright Produce Balances Deep Smoke
              </h2>
              <p className="font-sans text-[17px] leading-[1.74] text-[#3B362F]">
                Open-flame cooking shines brightest alongside freshness and acidity. In our sample
                seasonal pantry, sweet blistered tomatoes, crisp garden greens, citrus herbs, and
                soft goat cheese lift every richer hardwood entrée.
              </p>
              <p className="font-sans text-[16.5px] leading-[1.72] text-[#4E473F]">
                Menu concepts are intentionally written to adapt across harvests—lighter stone
                fruit and coastal fish in warm months, deeper root vegetables and slow-braised
                comforts when evenings turn crisp.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. DINING ATMOSPHERE — Dark Slate */}
      <section
        aria-labelledby="story-atmosphere-heading"
        className="bg-[#292825] text-[#F1EBDD] py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Dining Atmosphere"
              title="Warm Stone, Candlelight, & Quiet Poise"
              subtitle="Designed to feel inviting from the first glimpse at dusk to the final glass poured near the wine wall."
              theme="dark"
              align="left"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-7 mt-12 items-start">
            <ImageReveal className="md:col-span-7">
              <figure className="group">
                <RestaurantImage
                  imageKey="diningRoom"
                  hoverZoom
                  containerClassName="rounded-xl border border-[#F1EBDD]/12 shadow-[0_18px_42px_rgba(0,0,0,0.4)]"
                />
                <figcaption className="mt-3.5 font-sans text-[14.5px] text-[#D2CBC0]">
                  The stone fireplace, oak emblem, and circular chandelier anchor the main dining room.
                </figcaption>
              </figure>
            </ImageReveal>

            <ImageReveal delay={0.1} className="md:col-span-5">
              <figure className="group">
                <RestaurantImage
                  imageKey="booth"
                  hoverZoom
                  containerClassName="rounded-xl border border-[#F1EBDD]/12 shadow-[0_18px_42px_rgba(0,0,0,0.4)]"
                />
                <figcaption className="mt-3.5 font-sans text-[14.5px] text-[#D2CBC0]">
                  Tufted cognac leather booths along the illuminated wine wall encourage unhurried conversation.
                </figcaption>
              </figure>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 7. MEET THE CHEF — Fictional Concept Presentation */}
      <section
        aria-labelledby="meet-chef-heading"
        className="bg-[#171716] text-[#F1EBDD] py-20 sm:py-24 lg:py-28 border-t border-[#F1EBDD]/8"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <ImageReveal className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="w-full max-w-[360px]">
                <figure className="group">
                  <RestaurantImage
                    imageKey="chef"
                    hoverZoom
                    containerClassName="rounded-xl border border-[#C6A46B]/30 shadow-[0_24px_56px_rgba(0,0,0,0.55)]"
                  />
                  <figcaption className="mt-3.5 font-sans text-[14.5px] text-[#C4BDB0]">
                    Concept culinary photography · Fictional chef profile
                  </figcaption>
                </figure>
              </div>
            </ImageReveal>

            <Reveal className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-[#C6A46B]/75 shrink-0" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
                  Meet the Chef · Concept Profile
                </span>
              </div>
              <h2
                id="meet-chef-heading"
                className="font-serif text-[clamp(2rem,3.3vw,3rem)] font-medium leading-[1.16] text-[#F1EBDD]"
              >
                Leading the Pass with Restraint
              </h2>
              <p className="font-sans text-[17px] leading-[1.74] text-[#D2CBC0]">
                In this demonstration brand concept, the kitchen is led by a fictional Executive
                Chef persona dedicated to classic hardwood technique—pairing crisp seared proteins,
                hand-rolled pastas, bright seasonal salads, and warm cast-iron finishes without
                unnecessary complication.
              </p>
              <p className="font-sans text-[16.5px] leading-[1.72] text-[#CBC4B8]">
                Every evening begins long before the first door opens: seasoning the grill, testing
                broths, charring sourdough, and preparing garnishes tailored to guests seated around
                the hearth.
              </p>
              <p className="font-sans text-[14.5px] text-[#D4B47B] pt-2 border-t border-[#F1EBDD]/12">
                Transparency note: This chef presentation is a fictional concept role only and does
                not represent a real individual, biography, or culinary award.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION — Explore Menu & Private Dining */}
      <section className="bg-[#10100F] text-[#F1EBDD] py-18 sm:py-22 border-t border-[#C6A46B]/20">
        <div className="max-w-[920px] mx-auto px-5 sm:px-6 text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Next Step"
              title="Taste the Menu or Plan a Gathering"
              subtitle="Browse all ten interactive sample menu categories or explore our concept private dining spaces."
              theme="dark"
              align="center"
            />
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">
              <Link
                to={ROUTES.menu}
                className="btn-copper w-full sm:w-auto inline-flex items-center justify-center gap-2 font-sans text-[16px] font-semibold px-8 py-3.5 rounded-[10px] min-h-[50px]"
              >
                Explore Our Menu
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to={ROUTES.privateDining}
                className="w-full sm:w-auto inline-flex items-center justify-center font-sans text-[16px] font-medium px-8 py-3.5 rounded-[10px] border border-[#F1EBDD]/45 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#D4B47B] transition-colors min-h-[50px]"
              >
                Private Dining &amp; Events
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
