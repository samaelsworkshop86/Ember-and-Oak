import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, CheckCircle2, Users } from 'lucide-react';
import { IMAGES } from '../data/images';
import {
  EVENT_TYPES,
  PRIVATE_DINING_OCCASIONS,
  SAMPLE_EVENT_PACKAGES,
} from '../data/phase2';
import { ROUTES } from '../data/restaurant';
import { RestaurantImage } from '../components/RestaurantImage';
import { SectionHeading } from '../components/SectionHeading';
import { ImageReveal, Reveal } from '../components/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface InquiryFormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  guests: string;
  eventType: string;
  message: string;
}

type InquiryErrors = Partial<Record<keyof InquiryFormState, string>>;

const INITIAL_FORM: InquiryFormState = {
  name: '',
  email: '',
  phone: '',
  date: '',
  guests: '',
  eventType: EVENT_TYPES[0],
  message: '',
};

export function PrivateDiningPage() {
  useDocumentMeta({
    title: 'Private Dining & Events – EMBER & OAK',
    description:
      'Explore EMBER & OAK private dining experiences, sample event packages, and demonstration inquiry form for birthdays, anniversaries, corporate dinners, and group gatherings.',
    canonicalPath: ROUTES.privateDining,
  });

  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState<InquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<InquiryFormState | null>(null);

  const scrollToInquiry = () => {
    const el = document.getElementById('event-inquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof InquiryFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): InquiryErrors => {
    const next: InquiryErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const emailTrim = form.email.trim();
    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrim)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.date) {
      next.date = 'Please select a preferred date.';
    }
    const guestNum = Number(form.guests);
    if (!form.guests.trim() || !Number.isInteger(guestNum) || guestNum < 2 || guestNum > 120) {
      next.guests = 'Enter a whole guest count between 2 and 120.';
    }
    if (!form.eventType) {
      next.eventType = 'Please choose an event type.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedSummary(null);
      return;
    }
    setErrors({});
    setSubmittedSummary({ ...form });
  };

  const resetDemoForm = () => {
    setSubmittedSummary(null);
    setForm(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div className="bg-[#10100F] text-[#F1EBDD]">
      {/* 1. PREMIUM HERO — Phone proportional band + md+ full-bleed dark overlay */}
      <section
        aria-label="Private Dining Hero"
        className="relative md:min-h-[62vh] lg:min-h-[66vh] flex flex-col justify-between overflow-hidden bg-[#10100F]"
      >
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <img
            src={IMAGES.diningRoom.src}
            alt={IMAGES.diningRoom.alt}
            width={IMAGES.diningRoom.width}
            height={IMAGES.diningRoom.height}
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[58%_50%] scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#10100F]/95 via-[#10100F]/76 to-[#10100F]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#10100F]/90 via-transparent to-[#10100F]/65"
          />
        </div>

        <div className="h-[76px] sm:h-[86px] shrink-0" aria-hidden="true" />

        {/* Phone Hero Image Band */}
        <div className="md:hidden relative w-full bg-[#10100F]">
          <div className="relative w-full aspect-[628/356] overflow-hidden">
            <img
              src={IMAGES.diningRoom.src}
              alt={IMAGES.diningRoom.alt}
              width={IMAGES.diningRoom.width}
              height={IMAGES.diningRoom.height}
              loading="eager"
              decoding="sync"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[52%_48%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#10100F] via-[#10100F]/15 to-[#10100F]/35"
            />
          </div>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-6 lg:px-10 -mt-5 md:mt-0 pt-2 pb-12 md:py-20 lg:py-24 my-auto">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-4 mb-4 sm:mb-5">
              <span className="h-px w-10 sm:w-12 bg-[#C6A46B]/85 shrink-0" aria-hidden="true" />
              <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.22em] text-[#D4B47B]">
                Private Dining &amp; Events
              </span>
            </div>
            <h1 className="font-serif font-medium text-[#F1EBDD] leading-[1.08] tracking-[-0.015em] text-[clamp(2.4rem,5.2vw,4.35rem)]">
              Gather Around Your Own Table.
            </h1>
            <p className="font-sans text-[17px] sm:text-[19px] leading-[1.68] text-[#EAE4D9] mt-5 max-w-[56ch]">
              From milestone birthdays and anniversary toasts to executive dinners and family
              suppers, explore how EMBER &amp; OAK hosts unforgettable evenings in a warm,
              candlelit setting.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={scrollToInquiry}
                className="btn-copper inline-flex items-center justify-center gap-2 font-sans text-[16px] font-semibold px-7 py-3.5 rounded-[10px] min-h-[50px] cursor-pointer whitespace-nowrap"
              >
                Start Inquiry (Demo)
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to={ROUTES.menu}
                className="inline-flex items-center justify-center font-sans text-[16px] font-medium px-7 py-3.5 rounded-[10px] border border-[#F1EBDD]/55 bg-[#10100F]/60 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#D4B47B] transition-colors min-h-[50px] whitespace-nowrap"
              >
                Explore Sample Menu
              </Link>
            </div>
            <p className="font-sans text-[14px] text-[#D4B47B] mt-4">
              Demonstration only: Packages, pricing guidance, capacities, and the inquiry form are
              sample concept features—no real events or bookings are processed.
            </p>
          </div>
        </div>
      </section>

      {/* 2. EXPERIENCE & OCCASIONS — Warm Cream Asymmetric Split */}
      <section
        aria-labelledby="occasions-heading"
        className="bg-[#F1EBDD] text-[#171716] py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 space-y-6 lg:sticky lg:top-[120px]">
              <SectionHeading
                eyebrow="Hosted Experiences"
                title="Tailored to Every Occasion"
                subtitle="Spaces shaped around conversation, glowing amber glassware, and generous wood-fired courses served at your group's pace."
                theme="light"
                align="left"
              />
              <figure className="group">
                <RestaurantImage
                  imageKey="booth"
                  hoverZoom
                  containerClassName="rounded-xl shadow-[0_16px_38px_rgba(23,23,22,0.16)]"
                />
                <figcaption className="mt-3 font-sans text-[14.5px] text-[#4E473F]">
                  Semi-private wine-wall seating ideal for small celebrations
                </figcaption>
              </figure>
            </Reveal>

            <div className="lg:col-span-7 divide-y divide-[#171716]/14 border-y border-[#171716]/14">
              {PRIVATE_DINING_OCCASIONS.map((occasion, idx) => (
                <Reveal key={occasion.title} delay={idx * 0.06} className="py-7 first:pt-6 last:pb-6">
                  <p className="font-sans text-[13.5px] font-semibold uppercase tracking-[0.18em] text-[#8C522B]">
                    {occasion.category}
                  </p>
                  <h3 className="font-serif text-[25px] sm:text-[27px] font-medium text-[#171716] mt-1.5 leading-snug">
                    {occasion.title}
                  </h3>
                  <p className="font-sans text-[16.5px] leading-[1.7] text-[#3B362F] mt-2.5 max-w-[64ch]">
                    {occasion.description}
                  </p>
                  <p className="font-sans text-[14.5px] font-medium text-[#5C4C39] mt-3 inline-flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#8C522B]" aria-hidden="true" />
                    {occasion.groupNote}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CULINARY HIGHLIGHTS FOR GROUPS — Deep Charcoal */}
      <section className="bg-[#171716] text-[#F1EBDD] py-18 sm:py-22 border-t border-[#F1EBDD]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
            <ImageReveal>
              <figure className="group">
                <RestaurantImage
                  imageKey="steak"
                  hoverZoom
                  aspectClassOverride="aspect-[6/5]"
                  containerClassName="rounded-xl border border-[#F1EBDD]/12"
                />
                <figcaption className="mt-3.5">
                  <span className="font-serif text-[20px] text-[#F1EBDD] block">
                    Carved Hearth Cuts
                  </span>
                  <span className="font-sans text-[14.5px] text-[#C4BDB0]">
                    Shared prime steaks &amp; seasonal sides
                  </span>
                </figcaption>
              </figure>
            </ImageReveal>

            <ImageReveal delay={0.08}>
              <figure className="group">
                <RestaurantImage
                  imageKey="cocktail"
                  hoverZoom
                  aspectClassOverride="aspect-[6/5]"
                  containerClassName="rounded-xl border border-[#F1EBDD]/12"
                />
                <figcaption className="mt-3.5">
                  <span className="font-serif text-[20px] text-[#F1EBDD] block">
                    Welcome Cocktail Hour
                  </span>
                  <span className="font-sans text-[14.5px] text-[#C4BDB0]">
                    Crafted classics &amp; zero-proof pours
                  </span>
                </figcaption>
              </figure>
            </ImageReveal>

            <ImageReveal delay={0.14}>
              <figure className="group">
                <RestaurantImage
                  imageKey="cheesecake"
                  hoverZoom
                  aspectClassOverride="aspect-[6/5]"
                  containerClassName="rounded-xl border border-[#F1EBDD]/12"
                />
                <figcaption className="mt-3.5">
                  <span className="font-serif text-[20px] text-[#F1EBDD] block">
                    Celebration Desserts
                  </span>
                  <span className="font-sans text-[14.5px] text-[#C4BDB0]">
                    House pastry finishes &amp; espresso service
                  </span>
                </figcaption>
              </figure>
            </ImageReveal>
          </div>
        </div>
      </section>

      {/* 4. SAMPLE EVENT PACKAGES — Warm Black */}
      <section
        aria-labelledby="packages-heading"
        className="bg-[#10100F] text-[#F1EBDD] py-20 sm:py-24 lg:py-28 border-t border-[#F1EBDD]/8"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Sample Packages · Demonstration"
              title="Example Event Menus & Guidance"
              subtitle="Illustrative package outlines and sample pricing guidance only. Not a real offer, contract, or live availability guarantee."
              theme="dark"
              align="center"
            />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 mt-14">
            {SAMPLE_EVENT_PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 0.08} className="flex">
                <article className="w-full flex flex-col bg-[#171716] border border-[#F1EBDD]/12 rounded-xl p-7 sm:p-8">
                  <p className="font-sans text-[13.5px] font-medium uppercase tracking-[0.18em] text-[#D4B47B]">
                    {pkg.space}
                  </p>
                  <h3 className="font-serif text-[26px] font-medium text-[#F1EBDD] mt-2 leading-snug">
                    {pkg.name}
                  </h3>
                  <div className="mt-3 pb-5 border-b border-[#F1EBDD]/12 space-y-1">
                    <p className="font-sans text-[17px] font-semibold text-[#F1EBDD] tabular-nums">
                      {pkg.samplePrice}
                    </p>
                    <p className="font-sans text-[14.5px] text-[#C4BDB0] tabular-nums">
                      {pkg.guestRange}
                    </p>
                  </div>
                  <p className="font-sans text-[16px] leading-[1.68] text-[#D2CBC0] mt-5">
                    {pkg.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-[15px] text-[#CBC4B8] flex-1">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#C6A46B] shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({
                        ...prev,
                        eventType:
                          idx === 0
                            ? 'Birthday Celebration'
                            : idx === 1
                            ? 'Corporate / Client Dinner'
                            : 'Cocktail Reception Concept',
                      }));
                      scrollToInquiry();
                    }}
                    className="mt-7 w-full inline-flex items-center justify-center gap-2 font-sans text-[15px] font-semibold px-5 py-3 rounded-[10px] border border-[#C6A46B]/65 text-[#F1EBDD] hover:bg-[#C6A46B] hover:text-[#10100F] transition-colors min-h-[48px] cursor-pointer"
                  >
                    Reference in Demo Form
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE INQUIRY DEMONSTRATION FORM — Warm Cream */}
      <section
        id="event-inquiry-form"
        aria-labelledby="inquiry-heading"
        className="bg-[#F1EBDD] text-[#171716] py-20 sm:py-24 lg:py-28 scroll-mt-[92px]"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Inquiry Preview · Demo Only"
                title="Plan Your Concept Event"
                subtitle="Try the interactive inquiry form below to validate details and preview a confirmation summary. Nothing is transmitted externally and no event is booked."
                theme="light"
                align="left"
              />
              <figure className="max-w-[280px]">
                <RestaurantImage
                  imageKey="redWine"
                  containerClassName="rounded-xl shadow-[0_14px_34px_rgba(23,23,22,0.16)]"
                />
                <figcaption className="mt-3 font-sans text-[14.5px] text-[#4E473F]">
                  Curated beverage pairing notes included in sample planning
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="bg-[#E8E0CE]/75 border border-[#171716]/14 rounded-xl p-6 sm:p-9">
                {submittedSummary ? (
                  <div role="status" className="space-y-6">
                    <div className="flex items-start gap-3 text-[#7D4B28]">
                      <CheckCircle2 className="w-7 h-7 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h3 className="font-serif text-[26px] font-medium text-[#171716]">
                          Demonstration Inquiry Validated
                        </h3>
                        <p className="font-sans text-[15.5px] leading-[1.65] text-[#403B34] mt-1">
                          Nothing was sent, stored externally, or booked. This summary confirms the
                          local validation flow for this demonstration concept.
                        </p>
                      </div>
                    </div>

                    <dl className="divide-y divide-[#171716]/12 border-y border-[#171716]/12 text-[15.5px]">
                      <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="font-semibold text-[#171716]">Name</dt>
                        <dd className="text-[#3B362F]">{submittedSummary.name}</dd>
                      </div>
                      <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="font-semibold text-[#171716]">Email</dt>
                        <dd className="text-[#3B362F]">{submittedSummary.email}</dd>
                      </div>
                      {submittedSummary.phone.trim() && (
                        <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                          <dt className="font-semibold text-[#171716]">Phone</dt>
                          <dd className="text-[#3B362F] tabular-nums">{submittedSummary.phone}</dd>
                        </div>
                      )}
                      <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="font-semibold text-[#171716]">Preferred Date</dt>
                        <dd className="text-[#3B362F] tabular-nums">{submittedSummary.date}</dd>
                      </div>
                      <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="font-semibold text-[#171716]">Guest Count</dt>
                        <dd className="text-[#3B362F] tabular-nums">{submittedSummary.guests}</dd>
                      </div>
                      <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <dt className="font-semibold text-[#171716]">Event Type</dt>
                        <dd className="text-[#3B362F]">{submittedSummary.eventType}</dd>
                      </div>
                      {submittedSummary.message.trim() && (
                        <div className="py-3 space-y-1">
                          <dt className="font-semibold text-[#171716]">Notes / Special Requests</dt>
                          <dd className="text-[#3B362F] leading-relaxed">{submittedSummary.message}</dd>
                        </div>
                      )}
                    </dl>

                    <div className="flex flex-col sm:flex-row gap-3.5">
                      <button
                        type="button"
                        onClick={resetDemoForm}
                        className="btn-copper inline-flex items-center justify-center font-sans text-[15.5px] font-semibold px-6 py-3 rounded-[10px] min-h-[48px] cursor-pointer"
                      >
                        Reset Demo Inquiry
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className="inline-flex items-center justify-center font-sans text-[15.5px] font-medium px-6 py-3 rounded-[10px] border border-[#171716]/30 text-[#171716] hover:border-[#8C522B] hover:text-[#8C522B] transition-colors min-h-[48px] cursor-pointer"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inq-name"
                          className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                        >
                          Full Name <span className="text-[#8C522B]">*</span>
                        </label>
                        <input
                          id="inq-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={handleChange}
                          autoComplete="name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'inq-name-err' : undefined}
                          placeholder="Jordan Avery"
                          className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] min-h-[48px]"
                        />
                        {errors.name && (
                          <p id="inq-name-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inq-email"
                          className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                        >
                          Email Address <span className="text-[#8C522B]">*</span>
                        </label>
                        <input
                          id="inq-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          autoComplete="email"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'inq-email-err' : undefined}
                          placeholder="you@example.com"
                          className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] min-h-[48px]"
                        />
                        {errors.email && (
                          <p id="inq-email-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inq-phone"
                          className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                        >
                          Phone Number <span className="text-[#5C554C] font-normal">(optional)</span>
                        </label>
                        <input
                          id="inq-phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          autoComplete="tel"
                          placeholder="(555) 010-0199"
                          className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] min-h-[48px]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inq-date"
                          className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                        >
                          Preferred Date <span className="text-[#8C522B]">*</span>
                        </label>
                        <input
                          id="inq-date"
                          name="date"
                          type="date"
                          value={form.date}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.date)}
                          aria-describedby={errors.date ? 'inq-date-err' : undefined}
                          className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] focus:border-[#8C522B] min-h-[48px]"
                        />
                        {errors.date && (
                          <p id="inq-date-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                            {errors.date}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inq-guests"
                          className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                        >
                          Estimated Guests <span className="text-[#8C522B]">*</span>
                        </label>
                        <input
                          id="inq-guests"
                          name="guests"
                          type="number"
                          min={2}
                          max={120}
                          inputMode="numeric"
                          value={form.guests}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.guests)}
                          aria-describedby={errors.guests ? 'inq-guests-err' : undefined}
                          placeholder="16"
                          className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] min-h-[48px] tabular-nums"
                        />
                        {errors.guests && (
                          <p id="inq-guests-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                            {errors.guests}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inq-type"
                          className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                        >
                          Event Type <span className="text-[#8C522B]">*</span>
                        </label>
                        <select
                          id="inq-type"
                          name="eventType"
                          value={form.eventType}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.eventType)}
                          aria-describedby={errors.eventType ? 'inq-type-err' : undefined}
                          className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] focus:border-[#8C522B] min-h-[48px]"
                        >
                          {EVENT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.eventType && (
                          <p id="inq-type-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                            {errors.eventType}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inq-message"
                        className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                      >
                        Message or Special Requests{' '}
                        <span className="text-[#5C554C] font-normal">(optional)</span>
                      </label>
                      <textarea
                        id="inq-message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Dietary notes, preferred seating atmosphere, or sample menu questions..."
                        className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] leading-relaxed"
                      />
                    </div>

                    <div className="pt-2 space-y-3">
                      <button
                        type="submit"
                        className="btn-copper w-full sm:w-auto inline-flex items-center justify-center gap-2 font-sans text-[16px] font-semibold px-8 py-3.5 rounded-[10px] min-h-[50px] cursor-pointer"
                      >
                        Preview Inquiry Confirmation (Demo)
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <p className="font-sans text-[14px] text-[#4E473F] leading-relaxed">
                        Demonstration only: Submitting this form validates your input locally and
                        displays a preview summary. No email is sent and no real event is requested.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. SECONDARY CTAs — Menu & Gallery */}
      <section className="bg-[#171716] text-[#F1EBDD] py-16 sm:py-20 border-t border-[#F1EBDD]/10">
        <div className="max-w-[960px] mx-auto px-5 sm:px-6 text-center">
          <SectionHeading
            eyebrow="Continue Exploring"
            title="Pair Your Vision with Our Menu & Gallery"
            subtitle="Preview dishes across all ten sample menu categories or view the dining room and hearth photography up close."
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
              to={ROUTES.gallery}
              className="w-full sm:w-auto inline-flex items-center justify-center font-sans text-[15.5px] font-medium px-7 py-3.5 rounded-[10px] border border-[#F1EBDD]/40 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#D4B47B] transition-colors min-h-[48px]"
            >
              View Photo Gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
