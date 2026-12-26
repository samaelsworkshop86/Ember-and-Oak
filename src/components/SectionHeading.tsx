interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: 'dark' | 'light';
  align?: 'center' | 'left';
  as?: 'h2' | 'h3';
  className?: string;
}

/**
 * Editorial section header matching the approved mockup's copper-flanked
 * eyebrow and high-contrast serif display title.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  theme = 'dark',
  align = 'center',
  as = 'h2',
  className = '',
}: SectionHeadingProps) {
  const isLight = theme === 'light';
  const isCenter = align === 'center';
  const HeadingTag = as;

  return (
    <div className={`${isCenter ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'} ${className}`}>
      <div
        className={`flex items-center gap-4 ${isCenter ? 'justify-center' : 'justify-start'} mb-3.5`}
      >
        <span
          className={`h-px w-10 sm:w-12 shrink-0 ${
            isLight ? 'bg-[#B87549]/65' : 'bg-[#C6A46B]/65'
          }`}
          aria-hidden="true"
        />
        <span
          className={`font-sans text-[13.5px] sm:text-[14px] font-medium uppercase tracking-[0.2em] ${
            isLight ? 'text-[#8C522B]' : 'text-[#D4B47B]'
          }`}
        >
          {eyebrow}
        </span>
        {isCenter && (
          <span
            className={`h-px w-10 sm:w-12 shrink-0 ${
              isLight ? 'bg-[#B87549]/65' : 'bg-[#C6A46B]/65'
            }`}
            aria-hidden="true"
          />
        )}
      </div>
      <HeadingTag
        className={`font-serif font-medium tracking-[-0.015em] leading-[1.15] text-[clamp(2rem,3.4vw,3.15rem)] ${
          isLight ? 'text-[#171716]' : 'text-[#F1EBDD]'
        }`}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={`font-sans text-[16px] sm:text-[17px] leading-[1.7] mt-4 ${
            isLight ? 'text-[#443F38]' : 'text-[#C5BEB2]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
