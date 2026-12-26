import { type ChangeEvent, type FormEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, Clock, Info, Users } from 'lucide-react';
import { IMAGES } from '../data/images';
import { DINING_PREFERENCES, RESERVATION_TIME_SLOTS } from '../data/phase3';
import { ROUTES } from '../data/restaurant';
import { RestaurantImage } from '../components/RestaurantImage';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

interface ReservationFormState {
  date: string;
  time: string;
  guests: string;
  preference: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

type ReservationErrors = Partial<Record<keyof ReservationFormState, string>>;

function getLocalTodayISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatReadableDate(iso: string): string {
  if (!iso) return 'Not yet selected';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  const parsed = new Date(y, m - 1, d);
  return parsed.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function ReservationsPage() {
  useDocumentMeta({
    title: 'Reservations (Demo) – EMBER & OAK',
    description:
      'Preview the EMBER & OAK interactive reservation interface. Portfolio demonstration only — no real table can be reserved and no bookings are submitted.',
    canonicalPath: ROUTES.reservations,
  });

  const todayISO = useMemo(() => getLocalTodayISO(), []);

  const [form, setForm] = useState<ReservationFormState>({
    date: '',
    time: '',
    guests: '2',
    preference: DINING_PREFERENCES[0].label,
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [confirmed, setConfirmed] = useState<ReservationFormState | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ReservationFormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const selectTime = (slot: string) => {
    setForm((prev) => ({ ...prev, time: slot }));
    if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
  };

  const selectPreference = (label: string) => {
    setForm((prev) => ({ ...prev, preference: label }));
    if (errors.preference) setErrors((prev) => ({ ...prev, preference: undefined }));
  };

  const validate = (): ReservationErrors => {
    const next: ReservationErrors = {};
    if (!form.date) {
      next.date = 'Please choose a preferred dining date.';
    } else if (form.date < todayISO) {
      next.date = 'Please choose today or a future date (past dates are not allowed).';
    }
    if (!form.time) {
      next.time = 'Please select a sample seating time.';
    }
    const guestNum = Number(form.guests);
    if (!form.guests.trim() || !Number.isInteger(guestNum) || guestNum < 1 || guestNum > 12) {
      next.guests = 'Enter a guest count between 1 and 12 (for larger groups, visit Private Dining).';
    }
    if (!form.preference) {
      next.preference = 'Please select a dining area preference.';
    }
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const emailTrim = form.email.trim();
    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrim)) {
      next.email = 'Please enter a valid email address.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setConfirmed(null);
      return;
    }
    setErrors({});
    setConfirmed({ ...form });
  };

  const startAnother = () => {
    setConfirmed(null);
    setForm({
      date: '',
      time: '',
      guests: '2',
      preference: DINING_PREFERENCES[0].label,
      name: '',
      email: '',
      phone: '',
      notes: '',
    });
    setErrors({});
  };

  return (
    <div className="bg-[#10100F] text-[#F1EBDD]">
      {/* 1. HERO — Phone proportional band + md+ full-bleed dark overlay */}
      <section
        aria-label="Reservations Hero"
        className="relative md:min-h-[56vh] lg:min-h-[60vh] flex flex-col justify-between overflow-hidden bg-[#10100F]"
      >
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <img
            src={IMAGES.booth.src}
            alt={IMAGES.booth.alt}
            width={IMAGES.booth.width}
            height={IMAGES.booth.height}
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#10100F]/95 via-[#10100F]/78 to-[#10100F]/38"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#10100F]/92 via-transparent to-[#10100F]/65"
          />
        </div>

        <div className="h-[76px] sm:h-[86px] shrink-0" aria-hidden="true" />

        {/* Phone Hero Image Band */}
        <div className="md:hidden relative w-full bg-[#10100F]">
          <div className="relative w-full aspect-[327/210] overflow-hidden">
            <img
              src={IMAGES.booth.src}
              alt={IMAGES.booth.alt}
              width={IMAGES.booth.width}
              height={IMAGES.booth.height}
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
          <div className="max-w-[700px]">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 bg-[#C6A46B]/85 shrink-0" aria-hidden="true" />
              <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.22em] text-[#D4B47B]">
                Reservations · Portfolio Demonstration
              </span>
            </div>
            <h1 className="font-serif font-medium text-[#F1EBDD] leading-[1.08] tracking-[-0.015em] text-[clamp(2.4rem,5.2vw,4.35rem)]">
              Reserve a Table
            </h1>
            <p className="font-sans text-[17px] sm:text-[19px] leading-[1.68] text-[#EAE4D9] mt-5 max-w-[56ch]">
              Preview our interactive table reservation flow with live selection updates, area
              preferences, and client-side validation.
            </p>
            <div
              role="note"
              className="mt-6 flex items-start gap-3 rounded-xl bg-[#171716]/90 border border-[#C6A46B]/50 p-4 max-w-2xl"
            >
              <Info className="w-5 h-5 text-[#D4B47B] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-sans text-[14.5px] leading-relaxed text-[#E6DFD2]">
                <strong className="text-[#F1EBDD]">Demonstration Notice:</strong> This is a
                fictional portfolio demonstration only. No real table can be reserved, no
                availability is checked, and nothing is sent to a restaurant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE RESERVATION INTERFACE + LIVE SUMMARY — Warm Cream */}
      <section className="bg-[#F1EBDD] text-[#171716] py-16 sm:py-22 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          {confirmed ? (
            <Reveal className="max-w-3xl mx-auto">
              <div
                role="status"
                className="bg-[#E8E0CE]/80 border border-[#171716]/15 rounded-2xl p-7 sm:p-10 space-y-6"
              >
                <div className="flex items-start gap-3.5 text-[#7D4B28]">
                  <CheckCircle2 className="w-8 h-8 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-sans text-[13.5px] font-semibold uppercase tracking-[0.2em] text-[#8C522B]">
                      Demonstration Confirmation Only
                    </p>
                    <h2 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#171716] mt-1 leading-tight">
                      Sample Request Validated
                    </h2>
                    <p className="font-sans text-[16px] leading-[1.68] text-[#3B362F] mt-2">
                      <strong>No reservation was made, no table is held, and nothing was sent externally.</strong>{' '}
                      This preview simply confirms how your completed request would appear.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-[#171716]/12 border-y border-[#171716]/12 text-[16px]">
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-semibold text-[#171716]">Date</dt>
                    <dd className="text-[#35302A]">{formatReadableDate(confirmed.date)}</dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-semibold text-[#171716]">Time</dt>
                    <dd className="text-[#35302A] tabular-nums">{confirmed.time}</dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-semibold text-[#171716]">Guests</dt>
                    <dd className="text-[#35302A] tabular-nums">
                      {confirmed.guests} {Number(confirmed.guests) === 1 ? 'Guest' : 'Guests'}
                    </dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-semibold text-[#171716]">Dining Preference</dt>
                    <dd className="text-[#35302A]">{confirmed.preference}</dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-semibold text-[#171716]">Guest Name</dt>
                    <dd className="text-[#35302A]">{confirmed.name}</dd>
                  </div>
                  <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="font-semibold text-[#171716]">Email</dt>
                    <dd className="text-[#35302A]">{confirmed.email}</dd>
                  </div>
                  {confirmed.phone.trim() && (
                    <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="font-semibold text-[#171716]">Phone</dt>
                      <dd className="text-[#35302A] tabular-nums">{confirmed.phone}</dd>
                    </div>
                  )}
                  {confirmed.notes.trim() && (
                    <div className="py-3.5 space-y-1">
                      <dt className="font-semibold text-[#171716]">Special Requests</dt>
                      <dd className="text-[#35302A] leading-relaxed">{confirmed.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={startAnother}
                    className="btn-copper inline-flex items-center justify-center gap-2 font-sans text-[15.5px] font-semibold px-7 py-3.5 rounded-[10px] min-h-[48px] cursor-pointer"
                  >
                    Start Another Demonstration Request
                  </button>
                  <Link
                    to={ROUTES.menu}
                    className="inline-flex items-center justify-center gap-2 font-sans text-[15.5px] font-medium px-7 py-3.5 rounded-[10px] border border-[#171716]/30 text-[#171716] hover:border-[#8C522B] hover:text-[#8C522B] transition-colors min-h-[48px]"
                  >
                    Browse Our Menu
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Reservation Form */}
              <div className="lg:col-span-8 bg-[#E8E0CE]/70 border border-[#171716]/14 rounded-2xl p-6 sm:p-9">
                <h2 className="font-serif text-[28px] sm:text-[32px] font-medium text-[#171716]">
                  Request a Sample Table
                </h2>
                <p className="font-sans text-[15.5px] text-[#4A453E] mt-2 mb-7">
                  Select your preferences below to update the live summary. Required fields are
                  marked with an asterisk (<span className="text-[#8C522B] font-semibold">*</span>).
                </p>

                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  {/* Date & Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                      >
                        Preferred Date <span className="text-[#8C522B]">*</span>
                      </label>
                      <input
                        id="res-date"
                        name="date"
                        type="date"
                        min={todayISO}
                        value={form.date}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'res-date-err' : undefined}
                        className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] focus:border-[#8C522B] min-h-[48px]"
                      />
                      {errors.date && (
                        <p id="res-date-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                      >
                        Guest Count (1–12) <span className="text-[#8C522B]">*</span>
                      </label>
                      <input
                        id="res-guests"
                        name="guests"
                        type="number"
                        min={1}
                        max={12}
                        inputMode="numeric"
                        value={form.guests}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.guests)}
                        aria-describedby={errors.guests ? 'res-guests-err' : undefined}
                        className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] focus:border-[#8C522B] min-h-[48px] tabular-nums"
                      />
                      {errors.guests && (
                        <p id="res-guests-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                          {errors.guests}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <fieldset>
                    <legend className="font-sans text-[14.5px] font-semibold text-[#171716] mb-2.5">
                      Seating Time <span className="text-[#8C522B]">*</span>
                    </legend>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                      {RESERVATION_TIME_SLOTS.map((slot) => {
                        const selected = form.time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => selectTime(slot)}
                            className={`px-3 py-2.5 min-h-[46px] rounded-lg border font-sans text-[14.5px] font-medium tabular-nums transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#171716] text-[#F1EBDD] border-[#171716]'
                                : 'bg-[#F9F6EF] text-[#2F2B25] border-[#171716]/22 hover:border-[#8C522B]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {errors.time && (
                      <p role="alert" className="text-[14px] text-[#8E2D1A] mt-2 font-medium">
                        {errors.time}
                      </p>
                    )}
                  </fieldset>

                  {/* Dining Preference */}
                  <fieldset>
                    <legend className="font-sans text-[14.5px] font-semibold text-[#171716] mb-2.5">
                      Dining Area Preference <span className="text-[#8C522B]">*</span>
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {DINING_PREFERENCES.map((pref) => {
                        const selected = form.preference === pref.label;
                        return (
                          <button
                            key={pref.id}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => selectPreference(pref.label)}
                            className={`text-left px-4 py-3.5 min-h-[58px] rounded-xl border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#171716] text-[#F1EBDD] border-[#171716]'
                                : 'bg-[#F9F6EF] text-[#171716] border-[#171716]/22 hover:border-[#8C522B]'
                            }`}
                          >
                            <span className="block font-sans text-[15.5px] font-semibold">
                              {pref.label}
                            </span>
                            <span
                              className={`block font-sans text-[13.5px] mt-0.5 ${
                                selected ? 'text-[#D4B47B]' : 'text-[#524B42]'
                              }`}
                            >
                              {pref.note}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.preference && (
                      <p role="alert" className="text-[14px] text-[#8E2D1A] mt-2 font-medium">
                        {errors.preference}
                      </p>
                    )}
                  </fieldset>

                  {/* Contact Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#171716]/12">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                      >
                        Full Name <span className="text-[#8C522B]">*</span>
                      </label>
                      <input
                        id="res-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'res-name-err' : undefined}
                        placeholder="Jordan Avery"
                        className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] min-h-[48px]"
                      />
                      {errors.name && (
                        <p id="res-name-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-email"
                        className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                      >
                        Email Address <span className="text-[#8C522B]">*</span>
                      </label>
                      <input
                        id="res-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'res-email-err' : undefined}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] min-h-[48px]"
                      />
                      {errors.email && (
                        <p id="res-email-err" role="alert" className="text-[14px] text-[#8E2D1A] mt-1.5 font-medium">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                    >
                      Phone Number <span className="text-[#5C554C] font-normal">(optional)</span>
                    </label>
                    <input
                      id="res-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(555) 010-0199"
                      className="w-full sm:max-w-sm rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] min-h-[48px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-notes"
                      className="block font-sans text-[14.5px] font-semibold text-[#171716] mb-1.5"
                    >
                      Special Requests{' '}
                      <span className="text-[#5C554C] font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="res-notes"
                      name="notes"
                      rows={3}
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="Allergies, celebration note, accessibility needs, or seating request..."
                      className="w-full rounded-lg border border-[#171716]/25 bg-[#F9F6EF] px-4 py-3 text-[16px] text-[#171716] placeholder:text-[#6E675D] focus:border-[#8C522B] leading-relaxed"
                    />
                  </div>

                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      className="btn-copper w-full sm:w-auto inline-flex items-center justify-center gap-2 font-sans text-[16px] font-semibold px-8 py-3.5 rounded-[10px] min-h-[50px] cursor-pointer"
                    >
                      Preview Reservation Request (Demo)
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <p className="font-sans text-[14px] text-[#4E473F] leading-relaxed">
                      Reminder: Clicking submit only validates locally inside this demo page—no
                      reservation is placed and no restaurant receives this data.
                    </p>
                  </div>
                </form>
              </div>

              {/* Right: Live Reservation Summary */}
              <aside
                aria-label="Live reservation summary"
                className="lg:col-span-4 space-y-6 lg:sticky lg:top-[116px]"
              >
                <div className="bg-[#171716] text-[#F1EBDD] rounded-2xl p-6 sm:p-7 border border-[#C6A46B]/30 shadow-[0_18px_42px_rgba(23,23,22,0.22)]">
                  <p className="font-sans text-[13.5px] font-medium uppercase tracking-[0.2em] text-[#D4B47B]">
                    Live Summary · Demo
                  </p>
                  <h3 className="font-serif text-[25px] text-[#F1EBDD] mt-1.5">
                    Your Selection
                  </h3>

                  <dl className="mt-5 divide-y divide-[#F1EBDD]/12 text-[15.5px]">
                    <div className="py-3.5 flex items-start gap-3">
                      <Calendar className="w-4 h-4 text-[#D4B47B] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <dt className="text-[13.5px] uppercase tracking-[0.12em] text-[#B8B2A6]">
                          Date
                        </dt>
                        <dd className="text-[#F1EBDD] font-medium mt-0.5">
                          {formatReadableDate(form.date)}
                        </dd>
                      </div>
                    </div>

                    <div className="py-3.5 flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#D4B47B] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <dt className="text-[13.5px] uppercase tracking-[0.12em] text-[#B8B2A6]">
                          Time
                        </dt>
                        <dd className="text-[#F1EBDD] font-medium mt-0.5 tabular-nums">
                          {form.time || 'Not yet selected'}
                        </dd>
                      </div>
                    </div>

                    <div className="py-3.5 flex items-start gap-3">
                      <Users className="w-4 h-4 text-[#D4B47B] shrink-0 mt-1" aria-hidden="true" />
                      <div>
                        <dt className="text-[13.5px] uppercase tracking-[0.12em] text-[#B8B2A6]">
                          Guests
                        </dt>
                        <dd className="text-[#F1EBDD] font-medium mt-0.5 tabular-nums">
                          {form.guests
                            ? `${form.guests} ${Number(form.guests) === 1 ? 'Guest' : 'Guests'}`
                            : 'Not yet selected'}
                        </dd>
                      </div>
                    </div>

                    <div className="py-3.5">
                      <dt className="text-[13.5px] uppercase tracking-[0.12em] text-[#B8B2A6]">
                        Dining Preference
                      </dt>
                      <dd className="text-[#F1EBDD] font-medium mt-0.5">
                        {form.preference || 'Not yet selected'}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-5 pt-4 border-t border-[#F1EBDD]/12 font-sans text-[13.5px] text-[#C4BDB0] leading-relaxed">
                    Sample demonstration only — live table inventory, deposits, and confirmations
                    are not enabled.
                  </p>
                </div>

                <figure>
                  <RestaurantImage
                    imageKey="redWine"
                    containerClassName="rounded-xl shadow-[0_14px_32px_rgba(23,23,22,0.16)] max-w-[260px] mx-auto lg:mx-0"
                  />
                </figure>
              </aside>
            </div>
          )}
        </div>
      </section>

      {/* 3. SECONDARY LINKS — Menu & Private Dining */}
      <section className="bg-[#171716] text-[#F1EBDD] py-16 sm:py-20 border-t border-[#F1EBDD]/10">
        <div className="max-w-[960px] mx-auto px-5 sm:px-6 text-center">
          <SectionHeading
            eyebrow="Plan Your Evening"
            title="Explore Before You Visit"
            subtitle="Planning for more than 12 guests? Explore our Private Dining packages or browse all ten menu categories."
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
    </div>
  );
}
