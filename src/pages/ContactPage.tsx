import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Newspaper,
  Phone,
} from 'lucide-react';
import { IMAGES } from '../data/images';
import { CONTACT_TOPICS, SAMPLE_SERVICE_HOURS } from '../data/phase3';
import { RESTAURANT_CONFIG, ROUTES } from '../data/restaurant';
import { OakTreeMark } from '../components/OakLogo';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

const INITIAL_CONTACT: ContactFormState = {
  name: '',
  email: '',
  topic: CONTACT_TOPICS[0],
  message: '',
};

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact & Location (Demo) – EMBER & OAK',
    description:
      'View demonstration location placeholders, sample lunch/dinner/bar hours, stylized district map illustration, and interactive contact form for EMBER & OAK.',
    canonicalPath: ROUTES.contact,
  });

  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState<ContactFormState | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const emailTrim = form.email.trim();
    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrim)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.topic) {
      next.topic = 'Please select a topic.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setSubmitted(null);
      return;
    }
    setErrors({});
    setSubmitted({ ...form });
  };

  const handleSocialClick = (name: string) => {
    setSocialNotice(
      `Demonstration destination: ${name} is a fictional placeholder and does not link to a real EMBER & OAK account.`
    );
  };

  return (
    <div className="bg-[#10100F] text-[#F1EBDD]">
      {/* 1. HERO — Exterior image, heading fully below sticky header */}
      <section
        aria-label="Contact & Location Hero"
        className="relative md:min-h-[54vh] lg:min-h-[58vh] flex flex-col justify-between overflow-hidden bg-[#10100F]"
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
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#10100F]/95 via-[#10100F]/76 to-[#10100F]/38"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#10100F]/92 via-transparent to-[#10100F]/65"
          />
        </div>

        <div className="h-[76px] sm:h-[86px] shrink-0" aria-hidden="true" />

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

        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 sm:px-6 lg:px-10 -mt-5 md:mt-0 pt-2 pb-12 md:py-18 lg:py-22 my-auto">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 bg-[#C6A46B]/85 shrink-0" aria-hidden="true" />
              <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.22em] text-[#D4B47B]">
                Contact &amp; Location · Demo Placeholders
              </span>
            </div>
            <h1 className="font-serif font-medium text-[#F1EBDD] leading-[1.08] tracking-[-0.015em] text-[clamp(2.4rem,5.2vw,4.35rem)]">
              Connect With Us
            </h1>
            <p className="font-sans text-[17px] sm:text-[19px] leading-[1.68] text-[#EAE4D9] mt-5 max-w-[56ch]">
              Review demonstration contact details, sample lunch/dinner/bar hours, and test our
              local inquiry form. EMBER &amp; OAK is a fictional concept and not an operating
              business.
            </p>
          </div>
        </div>
      </section>

      {/* 2. LOCATION DETAILS + STYLIZED MAP PLACEHOLDER — Warm Cream */}
      <section className="bg-[#F1EBDD] text-[#171716] py-16 sm:py-22 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Centralized Demo Contact Details */}
            <Reveal className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Placeholder Details"
                title="Find the Hearth"
                subtitle="All contact channels below are clearly labeled fictional placeholders drawn from centralized configuration."
                theme="light"
                align="left"
              />

              <div className="space-y-5 pt-2 text-[16px] text-[#2A2622]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#8C522B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{RESTAURANT_CONFIG.location.street}</p>
                    <p>{RESTAURANT_CONFIG.location.cityStateZip}</p>
                    <p className="text-[14px] text-[#5C554C] mt-0.5">
                      Fictional placeholder address — not a real street location
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#8C522B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold tabular-nums">{RESTAURANT_CONFIG.location.phone}</p>
                    <p className="text-[14px] text-[#5C554C] mt-0.5">
                      Fictional 555 demonstration phone number
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#8C522B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold break-all">{RESTAURANT_CONFIG.location.email}</p>
                    <p className="text-[14px] text-[#5C554C] mt-0.5">
                      Reserved .example placeholder domain — receives no email
                    </p>
                  </div>
                </div>
              </div>

              {/* Demo Social Links */}
              <div className="pt-4 border-t border-[#171716]/12">
                <p className="font-sans text-[13.5px] font-semibold uppercase tracking-[0.16em] text-[#5C4C39] mb-3">
                  Social Channels (Demo Only)
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSocialClick('Instagram')}
                    aria-label="Instagram demo destination"
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[46px] rounded-lg border border-[#171716]/25 text-[#171716] hover:border-[#8C522B] hover:text-[#8C522B] transition-colors font-sans text-[14.5px] font-medium cursor-pointer"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                    Instagram
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialClick('Facebook')}
                    aria-label="Facebook demo destination"
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[46px] rounded-lg border border-[#171716]/25 text-[#171716] hover:border-[#8C522B] hover:text-[#8C522B] transition-colors font-sans text-[14.5px] font-medium cursor-pointer"
                  >
                    <Facebook className="w-4 h-4" aria-hidden="true" />
                    Facebook
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialClick('Journal')}
                    aria-label="Journal demo destination"
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[46px] rounded-lg border border-[#171716]/25 text-[#171716] hover:border-[#8C522B] hover:text-[#8C522B] transition-colors font-sans text-[14.5px] font-medium cursor-pointer"
                  >
                    <Newspaper className="w-4 h-4" aria-hidden="true" />
                    Journal
                  </button>
                </div>
                {socialNotice && (
                  <p role="status" className="font-sans text-[14px] text-[#7D4B28] mt-3 leading-relaxed">
                    {socialNotice}
                  </p>
                )}
              </div>
            </Reveal>

            {/* Elegant Map Presentation Placeholder (NO paid API, NO real location claim) */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div
                role="img"
                aria-label="Stylized demonstration map placeholder illustrating a fictional street grid with an EMBER & OAK oak tree marker. No real location is depicted."
                className="relative rounded-2xl overflow-hidden bg-[#171716] border border-[#171716]/20 shadow-[0_18px_46px_rgba(23,23,22,0.18)] aspect-[16/10] flex flex-col justify-between p-5 sm:p-7"
              >
                {/* Stylized Architectural Street Grid SVG */}
                <svg
                  viewBox="0 0 800 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute inset-0 w-full h-full opacity-55"
                  aria-hidden="true"
                >
                  <rect width="800" height="500" fill="#171716" />
                  {/* Subtle blocks */}
                  <rect x="60" y="55" width="160" height="105" rx="6" fill="#21201D" />
                  <rect x="250" y="55" width="180" height="105" rx="6" fill="#23211E" />
                  <rect x="460" y="55" width="140" height="105" rx="6" fill="#21201D" />
                  <rect x="630" y="55" width="120" height="105" rx="6" fill="#1F1E1B" />
                  <rect x="60" y="190" width="160" height="120" rx="6" fill="#201F1C" />
                  <rect x="460" y="190" width="140" height="120" rx="6" fill="#24221F" />
                  <rect x="630" y="190" width="120" height="120" rx="6" fill="#21201D" />
                  <rect x="60" y="340" width="160" height="110" rx="6" fill="#22201D" />
                  <rect x="250" y="340" width="180" height="110" rx="6" fill="#201F1C" />
                  <rect x="460" y="340" width="290" height="110" rx="6" fill="#22201D" />
                  {/* Avenues & Streets */}
                  <path d="M0 175H800" stroke="#C6A46B" strokeOpacity="0.28" strokeWidth="6" />
                  <path d="M0 325H800" stroke="#C6A46B" strokeOpacity="0.18" strokeWidth="4" />
                  <path d="M235 0V500" stroke="#C6A46B" strokeOpacity="0.22" strokeWidth="5" />
                  <path d="M445 0V500" stroke="#C6A46B" strokeOpacity="0.28" strokeWidth="6" />
                  <path d="M615 0V500" stroke="#C6A46B" strokeOpacity="0.16" strokeWidth="3" />
                  {/* Stylized diagonal park lane */}
                  <path d="M0 440L800 85" stroke="#B87549" strokeOpacity="0.22" strokeWidth="3" strokeDasharray="8 10" />
                  {/* Concentric glow around fictional pin */}
                  <circle cx="345" cy="250" r="88" stroke="#C6A46B" strokeOpacity="0.2" strokeWidth="1.5" />
                  <circle cx="345" cy="250" r="46" stroke="#B87549" strokeOpacity="0.38" strokeWidth="1.5" />
                </svg>

                {/* Top Demonstration Tag */}
                <div className="relative z-10 flex items-center justify-between gap-3">
                  <span className="font-sans text-[13.5px] font-medium uppercase tracking-[0.18em] text-[#D4B47B] bg-[#10100F]/85 border border-[#C6A46B]/40 rounded-md px-3 py-1.5">
                    Illustration Only · Fictional Map
                  </span>
                </div>

                {/* Centered Copper Oak Pin */}
                <div className="relative z-10 self-center flex flex-col items-center text-center my-auto">
                  <div className="w-16 h-16 rounded-full bg-[#10100F]/95 border-2 border-[#C6A46B] shadow-[0_0_32px_rgba(184,117,73,0.45)] flex items-center justify-center">
                    <OakTreeMark className="w-10 h-8" />
                  </div>
                  <p className="mt-3 font-serif text-[22px] text-[#F1EBDD] bg-[#10100F]/85 px-4 py-1 rounded-md border border-[#F1EBDD]/15">
                    EMBER &amp; OAK
                  </p>
                  <p className="font-sans text-[14px] text-[#D2CBC0] mt-1 bg-[#10100F]/85 px-3 py-0.5 rounded">
                    420 Example Hearth Avenue · Sample District
                  </p>
                </div>

                {/* Bottom Caption */}
                <p className="relative z-10 font-sans text-[13.5px] text-[#C4BDB0] text-center bg-[#10100F]/80 rounded-md px-3 py-1.5 max-w-lg mx-auto">
                  No external or paid map service is loaded. No real geographic address is shown.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SAMPLE OPENING HOURS (Lunch / Dinner / Bar) — Deep Charcoal */}
      <section
        aria-labelledby="hours-heading"
        className="bg-[#171716] text-[#F1EBDD] py-18 sm:py-22 border-t border-[#F1EBDD]/8"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <Reveal>
              <div className="flex items-center gap-3 mb-3 text-[#D4B47B]">
                <Clock className="w-5 h-5" aria-hidden="true" />
                <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em]">
                  Sample Schedule · Demonstration
                </span>
              </div>
              <h2
                id="hours-heading"
                className="font-serif text-[clamp(2rem,3vw,2.75rem)] font-medium text-[#F1EBDD]"
              >
                Opening Hours
              </h2>
            </Reveal>
            <p className="font-sans text-[14.5px] text-[#C4BDB0] max-w-md">
              Demonstration hours illustrating lunch, dinner, and bar service windows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SAMPLE_SERVICE_HOURS.map((row) => (
              <div
                key={row.days}
                className="bg-[#10100F] border border-[#F1EBDD]/12 rounded-xl p-6 space-y-4"
              >
                <h3 className="font-serif text-[21px] text-[#D4B47B] pb-3 border-b border-[#F1EBDD]/12">
                  {row.days}
                </h3>
                <dl className="space-y-3 text-[15px]">
                  <div>
                    <dt className="text-[13.5px] uppercase tracking-[0.14em] text-[#B8B2A6]">
                      Lunch
                    </dt>
                    <dd className="text-[#F1EBDD] tabular-nums mt-0.5">{row.lunch}</dd>
                  </div>
                  <div>
                    <dt className="text-[13.5px] uppercase tracking-[0.14em] text-[#B8B2A6]">
                      Dinner
                    </dt>
                    <dd className="text-[#F1EBDD] tabular-nums mt-0.5">{row.dinner}</dd>
                  </div>
                  <div>
                    <dt className="text-[13.5px] uppercase tracking-[0.14em] text-[#B8B2A6]">
                      Bar
                    </dt>
                    <dd className="text-[#F1EBDD] tabular-nums mt-0.5">{row.bar}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONTACT INQUIRY DEMONSTRATION FORM — Warm Cream */}
      <section
        id="contact-form"
        aria-labelledby="contact-form-heading"
        className="bg-[#F1EBDD] text-[#171716] py-18 sm:py-24 scroll-mt-[92px]"
      >
        <div className="max-w-[920px] mx-auto px-5 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              eyebrow="Send a Message · Demo Only"
              title="Contact Inquiry Form"
              subtitle="Test our client-side inquiry flow. Nothing is transmitted externally and no email leaves your browser."
              theme="light"
              align="center"
            />
          </Reveal>

          <div className="mt-10 bg-[#E8E0CE]/75 border border-[#171716]/14 rounded-2xl p-6 sm:p-10">
            {submitted ? (
              <div role="status" className="space-y-6">
                <div className="flex items-start gap-3 text-[#7D4B28]">
                  <CheckCircle2 className="w-7 h-7 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-[26px] font-medium text-[#171716]">
                      Demonstration Message Validated
                    </h3>
                    <p className="font-sans text-[16px] leading-[1.68] text-[#3B362F] mt-1">
                      Nothing was sent externally. No real inbox received this message, and no
                      personal data was stored.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-[#171716]/12 border-y border-[#171716]/12 text-[15.5px]">
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-semibold text-[#171716]">Name</dt>
                    <dd className="text-[#35302A]">{submitted.name}</dd>
                  </div>
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-semibold text-[#171716]">Email</dt>
                    <dd className="text-[#35302A]">{submitted.email}</dd>
                  </div>
                  <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-semibold text-[#171716]">Topic</dt>
                    <dd className="text-[#35302A]">{submitted.topic}</dd>
                  </div>
                  <div className="py-3 space-y-1">
                    <dt className="font-semibold text-[#171716]">Message</dt>
                    <dd className="text-[#35302A] leading-relaxed">{submitted.message}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setForm(INITIAL_CONTACT);
                    setErrors({});
                  }}
                  className="btn-copper inline-flex items-center justify-center font-sans text-[15.5px] font-semibold px-7 py-3.5 rounded-[10px] min-h-[48px] cursor-pointer"
                >
                  Send Another Demonstration Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                    >
                      Your Name <span className="text-[#8C522B]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-err' : undefined}
                      placeholder="Jordan Avery"
                      className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] min-h-[48px]"
                    />
                    {errors.name && (
                      <p id="contact-name-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                    >
                      Email Address <span className="text-[#8C522B]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-err' : undefined}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] min-h-[48px]"
                    />
                    {errors.email && (
                      <p id="contact-email-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                  >
                    Subject / Topic <span className="text-[#8C522B]">*</span>
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.topic)}
                    className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] focus:border-[#8C522B] min-h-[48px]"
                  >
                    {CONTACT_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                  >
                    Message <span className="text-[#8C522B]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-err' : undefined}
                    placeholder="Share a question or test note for this demonstration form..."
                    className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] leading-relaxed"
                  />
                  {errors.message && (
                    <p id="contact-message-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    className="btn-copper w-full sm:w-auto inline-flex items-center justify-center gap-2 font-sans text-[16px] font-semibold px-8 py-3.5 rounded-[10px] min-h-[50px] cursor-pointer"
                  >
                    Preview Message Confirmation (Demo)
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <p className="font-sans text-[14px] text-[#4E473F]">
                    Local demonstration only — nothing is emailed, saved, or sent externally.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 5. CTAs TO RESERVATIONS, MENU & PRIVATE DINING */}
      <section className="bg-[#171716] text-[#F1EBDD] py-16 sm:py-20 border-t border-[#F1EBDD]/10">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-6 text-center">
          <SectionHeading
            eyebrow="Explore More"
            title="Plan Your Visit"
            theme="dark"
            align="center"
          />
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mt-8">
            <Link
              to={ROUTES.reservations}
              className="btn-copper w-full sm:w-auto inline-flex items-center justify-center gap-2 font-sans text-[15.5px] font-semibold px-7 py-3.5 rounded-[10px] min-h-[48px]"
            >
              Reservations (Demo)
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to={ROUTES.menu}
              className="w-full sm:w-auto inline-flex items-center justify-center font-sans text-[15.5px] font-medium px-7 py-3.5 rounded-[10px] border border-[#F1EBDD]/40 text-[#F1EBDD] hover:border-[#C6A46B] hover:text-[#D4B47B] transition-colors min-h-[48px]"
            >
              Explore Our Menu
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
    </div>
  );
}
