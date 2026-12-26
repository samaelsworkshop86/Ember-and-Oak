import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Instagram, Facebook, Newspaper, MapPin, Phone, Clock } from 'lucide-react';
import { PRIMARY_NAV_LINKS, RESTAURANT_CONFIG, ROUTES } from '../data/restaurant';
import { MENU_CATEGORIES } from '../data/menu';
import { BrandLockup } from './OakLogo';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'demo-success'>('idle');
  const [feedback, setFeedback] = useState('');
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);

    if (!validEmail) {
      setStatus('error');
      setFeedback('Please enter a valid email address to test this demonstration form.');
      return;
    }

    setStatus('demo-success');
    setFeedback(
      `Demo only: "${trimmed}" was validated locally. No real mailing list subscription was created.`
    );
    setEmail('');
  };

  const handleSocialDemo = (label: string) => {
    setSocialNotice(`Demonstration link: ${label} is a placeholder destination for this fictional concept.`);
    window.setTimeout(() => {
      setSocialNotice((prev) => (prev?.includes(label) ? null : prev));
    }, 4500);
  };

  return (
    <footer className="bg-[#10100F] text-[#EAE4D9] border-t border-[#F1EBDD]/12">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-6 lg:px-10 pt-16 sm:pt-20 pb-20 sm:pb-24">
        {/* Top editorial footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link to={ROUTES.home} className="inline-block rounded-sm">
              <BrandLockup size="footer" />
            </Link>
            <p className="text-[16px] leading-[1.7] text-[#CBC4B8] max-w-sm">
              {RESTAURANT_CONFIG.shortDescription}
            </p>
            <div className="space-y-3 pt-1 text-[15px] text-[#D8D1C4]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C98553] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {RESTAURANT_CONFIG.location.street}, {RESTAURANT_CONFIG.location.cityStateZip}
                  <span className="block text-[14px] text-[#B8B2A6] mt-0.5">
                    Demonstration placeholder address
                  </span>
                </span>
              </p>
              <p className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#C98553] shrink-0" aria-hidden="true" />
                <span>{RESTAURANT_CONFIG.location.phone} (Demo)</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C98553] shrink-0 mt-1" aria-hidden="true" />
                <span>Tue–Thu 5–10 PM · Fri–Sat 4:30–11 PM · Sun 4–9 PM</span>
              </p>
            </div>

            {/* Demo Social Icons */}
            <div className="pt-2">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSocialDemo('Instagram')}
                  aria-label="Instagram demonstration destination"
                  className="w-11 h-11 rounded-full border border-[#F1EBDD]/25 flex items-center justify-center text-[#E0D9CC] hover:border-[#C6A46B] hover:text-[#C6A46B] transition-colors cursor-pointer"
                >
                  <Instagram className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialDemo('Facebook')}
                  aria-label="Facebook demonstration destination"
                  className="w-11 h-11 rounded-full border border-[#F1EBDD]/25 flex items-center justify-center text-[#E0D9CC] hover:border-[#C6A46B] hover:text-[#C6A46B] transition-colors cursor-pointer"
                >
                  <Facebook className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialDemo('Journal & Updates')}
                  aria-label="Journal demonstration destination"
                  className="w-11 h-11 rounded-full border border-[#F1EBDD]/25 flex items-center justify-center text-[#E0D9CC] hover:border-[#C6A46B] hover:text-[#C6A46B] transition-colors cursor-pointer"
                >
                  <Newspaper className="w-4 h-4" />
                </button>
              </div>
              {socialNotice && (
                <p role="status" className="text-[14px] text-[#D4B47B] mt-3 leading-relaxed">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-[21px] text-[#F1EBDD] mb-5">Explore</h3>
            <ul className="space-y-3 text-[15.5px]">
              {PRIMARY_NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[#D2CBC0] hover:text-[#D4B47B] transition-colors inline-flex items-center py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to={ROUTES.reservations}
                  className="text-[#D4B47B] hover:text-[#E7CA96] transition-colors inline-flex items-center py-0.5 font-medium"
                >
                  Reserve a Table
                </Link>
              </li>
            </ul>
          </div>

          {/* Menu Category Deep Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-[21px] text-[#F1EBDD] mb-5">Menu Categories</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[15px]">
              {MENU_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`${ROUTES.menu}?category=${encodeURIComponent(category.id)}`}
                    className="text-[#D2CBC0] hover:text-[#D4B47B] transition-colors inline-block py-0.5 leading-snug"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Demonstration */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-[21px] text-[#F1EBDD] mb-5">Notes from the Hearth</h3>
            <p className="text-[15.5px] text-[#CBC4B8] leading-relaxed mb-4">
              Seasonal menu previews and supper notes.{' '}
              <span className="text-[#D4B47B]">Demonstration interface only</span> — no emails are
              stored or sent.
            </p>
            <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-3">
              <div>
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address for newsletter demonstration
                </label>
                <div className="flex gap-2">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') {
                        setStatus('idle');
                        setFeedback('');
                      }
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="min-w-0 flex-1 bg-[#171716] border border-[#F1EBDD]/25 rounded-lg px-3.5 py-2.5 text-[15.5px] text-[#F1EBDD] placeholder:text-[#A8A39A] focus:border-[#C6A46B] min-h-[46px]"
                  />
                  <button
                    type="submit"
                    aria-label="Test newsletter demonstration form"
                    className="btn-copper inline-flex items-center justify-center px-4 rounded-lg min-h-[46px] min-w-[46px] shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {status === 'error' && (
                <p role="alert" className="text-[14px] text-[#F0AE8A] leading-relaxed">
                  {feedback}
                </p>
              )}
              {status === 'demo-success' && (
                <p role="status" className="text-[14px] text-[#D4B47B] flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-8 border-t border-[#F1EBDD]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 text-[14.5px] text-[#C4BDB0]">
          <div className="space-y-2">
            <p className="text-[#E6DFD2] font-medium">
              &copy; {RESTAURANT_CONFIG.copyrightYear} {RESTAURANT_CONFIG.brandName}.{' '}
              {RESTAURANT_CONFIG.phaseNotice}.
            </p>
            <p className="text-[14px] leading-relaxed text-[#C4BDB0] max-w-3xl">
              {RESTAURANT_CONFIG.demoDisclaimer}
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0 text-[15px]">
            <Link
              to={ROUTES.privacy}
              className="text-[#D8D1C4] hover:text-[#D4B47B] transition-colors py-1 whitespace-nowrap"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-[#F1EBDD]/30">
              /
            </span>
            <Link
              to={ROUTES.terms}
              className="text-[#D8D1C4] hover:text-[#D4B47B] transition-colors py-1 whitespace-nowrap"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
