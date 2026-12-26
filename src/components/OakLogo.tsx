import { useId } from 'react';

interface OakTreeMarkProps {
  className?: string;
}

/**
 * Custom copper oak-tree silhouette emblem inspired by the EMBER & OAK
 * brand board and approved homepage mockup.
 */
export function OakTreeMark({ className = 'w-11 h-9' }: OakTreeMarkProps) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 120 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="60" y1="4" x2="60" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFAD7C" />
          <stop offset="48%" stopColor="#C1804F" />
          <stop offset="100%" stopColor="#9A5B32" />
        </linearGradient>
      </defs>

      {/* Organic spreading canopy silhouette built from layered foliage clusters */}
      <g fill={`url(#${gradId})`}>
        {/* Outer & upper crown */}
        <circle cx="60" cy="18" r="10.5" />
        <circle cx="47" cy="21" r="9.5" />
        <circle cx="73" cy="21" r="9.5" />
        <circle cx="35" cy="27" r="8.5" />
        <circle cx="85" cy="27" r="8.5" />
        <circle cx="24" cy="36" r="8" />
        <circle cx="96" cy="36" r="8" />
        <circle cx="17" cy="46" r="6.8" />
        <circle cx="103" cy="46" r="6.8" />
        {/* Inner crown fullness */}
        <ellipse cx="60" cy="35" rx="34" ry="15" />
        <circle cx="28" cy="47" r="8" />
        <circle cx="40" cy="45" r="9" />
        <circle cx="52" cy="44" r="9.5" />
        <circle cx="68" cy="44" r="9.5" />
        <circle cx="80" cy="45" r="9" />
        <circle cx="92" cy="47" r="8" />
        <circle cx="21" cy="52" r="5" />
        <circle cx="99" cy="52" r="5" />
        <circle cx="33" cy="53" r="4.8" />
        <circle cx="87" cy="53" r="4.8" />
        {/* Fine scalloped outer leaf tips */}
        <circle cx="55" cy="10" r="4.2" />
        <circle cx="66" cy="11" r="4" />
        <circle cx="41" cy="16" r="4.3" />
        <circle cx="79" cy="16" r="4.3" />
        <circle cx="29" cy="25" r="4.2" />
        <circle cx="91" cy="25" r="4.2" />
        <circle cx="18" cy="34" r="4" />
        <circle cx="102" cy="34" r="4" />
        <circle cx="12" cy="44" r="3.4" />
        <circle cx="108" cy="44" r="3.4" />
      </g>

      {/* Subtle negative-space sky apertures inside the canopy for bark/branch character */}
      <g fill="#10100F" opacity="0.28">
        <path d="M51 39c2-4 5-6 9-6s7 2 8 6c-3-1.5-5.5-2-8.5-2s-5.5.5-8.5 2Z" />
        <circle cx="42" cy="35" r="2.2" />
        <circle cx="77" cy="34" r="2.1" />
        <circle cx="30" cy="41" r="1.9" />
        <circle cx="89" cy="40" r="1.9" />
        <circle cx="60" cy="24" r="1.8" />
      </g>

      {/* Sculpted trunk, main boughs, and grounded roots */}
      <path
        d="M55 44C54 53 53 63 49 71C45 77 37 81 26 83C36 83 45 81 51 77C54 79 55 82 55 84C57 81 59 79 60 77C62 79 63 82 65 84C65 81 67 79 70 77C76 81 84 83 94 83C83 81 75 77 71 71C67 63 66 53 65 44L78 39L75 37L64 41L62 32L59 32L57 41L45 37L42 39L55 44Z"
        fill={`url(#${gradId})`}
      />
      {/* Left & right secondary roots */}
      <path
        d="M48 72C42 75 36 77 31 78C38 78 44 76 49 74M72 72C78 75 84 77 89 78C82 78 76 76 71 74"
        stroke={`url(#${gradId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Soft grounded base line */}
      <path
        d="M22 83.5C38 82.8 82 82.8 98 83.5"
        stroke={`url(#${gradId})`}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

interface BrandLockupProps {
  size?: 'header' | 'footer';
}

export function BrandLockup({ size = 'header' }: BrandLockupProps) {
  const isFooter = size === 'footer';

  return (
    <span className={`inline-flex items-center ${isFooter ? 'gap-3.5' : 'gap-2.5 sm:gap-3'} shrink-0`}>
      <OakTreeMark className={isFooter ? 'w-14 h-11 shrink-0' : 'w-10 h-8 sm:w-12 sm:h-9 shrink-0'} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-medium tracking-[0.06em] text-[#F1EBDD] whitespace-nowrap ${
            isFooter ? 'text-xl sm:text-2xl' : 'text-[17px] sm:text-[21px]'
          }`}
        >
          EMBER{' '}
          <span className="text-[#C98553] font-normal italic sm:not-italic">&amp;</span>{' '}
          OAK
        </span>
        <span
          className={`font-sans uppercase text-[#E0D7C8] whitespace-nowrap ${
            isFooter
              ? 'text-[13px] tracking-[0.2em] mt-1.5'
              : 'text-[11px] sm:text-[12.5px] tracking-[0.16em] sm:tracking-[0.2em] mt-1'
          }`}
        >
          KITCHEN | BAR | SOCIAL
        </span>
      </span>
    </span>
  );
}
