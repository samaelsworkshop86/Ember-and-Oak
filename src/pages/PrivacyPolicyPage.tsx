import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PRIVACY_LAST_UPDATED, PRIVACY_SECTIONS } from '../data/phase3';
import { RESTAURANT_CONFIG, ROUTES } from '../data/restaurant';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy (Demo) – EMBER & OAK',
    description:
      'Demonstration Privacy Policy for the fictional EMBER & OAK restaurant portfolio website explaining local-only forms and zero external data collection.',
    canonicalPath: ROUTES.privacy,
  });

  return (
    <div className="bg-[#10100F] text-[#F1EBDD] pt-[84px] sm:pt-[92px]">
      {/* Hero Header */}
      <section className="bg-[#10100F] border-b border-[#F1EBDD]/10 pt-10 pb-12 sm:pt-16 sm:pb-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-4">
              <span className="h-px w-10 bg-[#C6A46B]/85 shrink-0" aria-hidden="true" />
              <span className="font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.22em] text-[#D4B47B]">
                Legal Information · Demonstration Site
              </span>
            </div>
            <h1 className="font-serif font-medium text-[#F1EBDD] leading-[1.08] tracking-[-0.015em] text-[clamp(2.35rem,5vw,4rem)]">
              Privacy Policy
            </h1>
            <p className="font-sans text-[17px] sm:text-[18px] leading-[1.68] text-[#D8D2C6] mt-4 max-w-2xl">
              Clear transparency for visitors reviewing the fictional EMBER &amp; OAK portfolio
              demonstration website.
            </p>
            <p className="font-sans text-[14.5px] text-[#D4B47B] mt-4">
              Last updated: {PRIVACY_LAST_UPDATED}
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Legal Reading Surface */}
      <section className="bg-[#F1EBDD] text-[#171716] py-16 sm:py-22">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contents Anchor List */}
          <nav
            aria-label="Privacy policy sections"
            className="lg:col-span-3 lg:sticky lg:top-[116px] bg-[#E8E0CE]/75 border border-[#171716]/12 rounded-xl p-6"
          >
            <h2 className="font-sans text-[13.5px] font-semibold uppercase tracking-[0.18em] text-[#8C522B] mb-4">
              On This Page
            </h2>
            <ul className="space-y-2.5 text-[15.5px]">
              {PRIVACY_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="text-[#35302A] hover:text-[#8C522B] transition-colors inline-block py-0.5 leading-snug"
                  >
                    {sec.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Prose Content */}
          <article className="lg:col-span-9 max-w-[84ch] space-y-10">
            {PRIVACY_SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-[112px] space-y-4">
                <h2 className="font-serif text-[26px] sm:text-[29px] font-medium text-[#171716] leading-snug">
                  {section.title}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="font-sans text-[17px] sm:text-[18px] leading-[1.78] text-[#26221D]">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pt-1 text-[17px] leading-[1.72] text-[#26221D]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#8C522B] shrink-0 mt-2.5"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Placeholder Contact Reference */}
            <div className="pt-8 border-t border-[#171716]/15 space-y-3">
              <h2 className="font-serif text-[24px] text-[#171716]">
                Demonstration Contact Reference
              </h2>
              <p className="font-sans text-[16px] leading-[1.7] text-[#3B362F]">
                Placeholder reference only: {RESTAURANT_CONFIG.brandName} ·{' '}
                {RESTAURANT_CONFIG.location.street}, {RESTAURANT_CONFIG.location.cityStateZip} ·{' '}
                {RESTAURANT_CONFIG.location.email} (receives no mail).
              </p>
            </div>

            {/* Links back to Home & Contact */}
            <div className="pt-6 flex flex-col sm:flex-row gap-3.5">
              <Link
                to={ROUTES.home}
                className="btn-copper inline-flex items-center justify-center gap-2 font-sans text-[15.5px] font-semibold px-7 py-3.5 rounded-[10px] min-h-[48px]"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                Back to Home
              </Link>
              <Link
                to={ROUTES.contact}
                className="inline-flex items-center justify-center gap-2 font-sans text-[15.5px] font-medium px-7 py-3.5 rounded-[10px] border border-[#171716]/30 text-[#171716] hover:border-[#8C522B] hover:text-[#8C522B] transition-colors min-h-[48px]"
              >
                Contact &amp; Location
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
