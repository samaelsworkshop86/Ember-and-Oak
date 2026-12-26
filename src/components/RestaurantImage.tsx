import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { IMAGES, type ImageKey } from '../data/images';

interface RestaurantImageProps {
  imageKey: ImageKey;
  className?: string;
  containerClassName?: string;
  eager?: boolean;
  hoverZoom?: boolean;
  /** Override alt text only if contextual detail helps screen readers */
  altOverride?: string;
  /** Override aspect class if needed while keeping framing clean */
  aspectClassOverride?: string;
}

/**
 * Renders one of the 11 individual provided photographs inside a contained,
 * proportional frame. Automatically applies precision edge-crops for the soup
 * and salad assets so bottom banner fragments and thin edge borders are never visible.
 */
export function RestaurantImage({
  imageKey,
  className = '',
  containerClassName = '',
  eager = false,
  hoverZoom = false,
  altOverride,
  aspectClassOverride,
}: RestaurantImageProps) {
  const [failed, setFailed] = useState(false);
  const asset = IMAGES[imageKey];
  const altText = altOverride ?? asset.alt;

  if (failed) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#292825] via-[#1C1B19] to-[#10100F] flex flex-col items-center justify-center p-6 text-center ${
          aspectClassOverride ?? asset.aspectClass
        } ${containerClassName}`}
        role="img"
        aria-label={altText}
      >
        <Utensils className="w-7 h-7 text-[#B87549]/80 mb-2" aria-hidden="true" />
        <span className="font-serif text-base text-[#F1EBDD]">{asset.label}</span>
        <span className="font-sans text-[13.5px] text-[#C4BDB0] mt-1">EMBER &amp; OAK</span>
      </div>
    );
  }

  // Soup and Salad use exact inset-offset crops inside an overflow-hidden frame
  // so small edge banner fragments and thin borders are cleanly eliminated.
  const isSoupCrop = asset.cropPreset === 'soup';
  const isSaladCrop = asset.cropPreset === 'salad';
  const effectiveAspect = aspectClassOverride ?? asset.aspectClass;

  return (
    <div
      className={`relative overflow-hidden bg-[#171716] ${effectiveAspect} ${containerClassName}`}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 ease-out ${
          hoverZoom ? 'group-hover:scale-[1.05]' : ''
        }`}
      >
        {isSoupCrop ? (
          <img
            src={asset.src}
            alt={altText}
            width={asset.width}
            height={asset.height}
            loading={eager ? 'eager' : 'lazy'}
            decoding={eager ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`absolute left-0 -top-[6.2%] w-full max-w-none h-auto select-none ${className}`}
          />
        ) : isSaladCrop ? (
          <img
            src={asset.src}
            alt={altText}
            width={asset.width}
            height={asset.height}
            loading={eager ? 'eager' : 'lazy'}
            decoding={eager ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`absolute -left-[6.5%] -top-[6.8%] w-[106.5%] max-w-none h-auto select-none ${className}`}
          />
        ) : (
          <img
            src={asset.src}
            alt={altText}
            width={asset.width}
            height={asset.height}
            loading={eager ? 'eager' : 'lazy'}
            decoding={eager ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover select-none ${className}`}
            style={{ objectPosition: asset.objectPosition ?? 'center center' }}
          />
        )}
      </div>
    </div>
  );
}
