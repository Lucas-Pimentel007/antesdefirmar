import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { buildCheckoutUrl, IMAGES } from '../data/productData';

interface CheckoutButtonProps {
  label: string;
  fullWidth?: boolean;
  size?: 'md' | 'lg';
  className?: string;
  hrefOverride?: string;
  eagerIcon?: boolean;
}

export function CheckoutButton({
  label,
  fullWidth = false,
  size = 'lg',
  className = '',
  hrefOverride,
  eagerIcon = false,
}: CheckoutButtonProps) {
  const [iconFailed, setIconFailed] = useState(false);
  const isInternalAnchor = Boolean(hrefOverride && hrefOverride.startsWith('#'));
  const [href, setHref] = useState<string>(() => hrefOverride ?? buildCheckoutUrl());

  useEffect(() => {
    setHref(hrefOverride ?? buildCheckoutUrl());
  }, [hrefOverride]);

  const sizeClasses =
    size === 'md'
      ? 'px-5 py-3 text-sm min-h-[48px]'
      : 'px-6 py-4 text-base sm:text-[17px] min-h-[54px]';

  return (
    <a
      href={href}
      target={isInternalAnchor ? undefined : '_blank'}
      rel={isInternalAnchor ? undefined : 'noopener noreferrer'}
      data-checkout-link={isInternalAnchor ? undefined : 'true'}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#F2A900] font-display font-extrabold uppercase tracking-[0.02em] text-[#0F2A43] shadow-[0_6px_0_0_#C28600] transition-all duration-150 hover:bg-[#E09B00] active:translate-y-[3px] active:shadow-[0_3px_0_0_#C28600] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0E7C7B]/45 ${sizeClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {iconFailed ? (
        <ShoppingBag className="h-5 w-5 shrink-0 text-[#0F2A43]" aria-hidden="true" />
      ) : (
        <img
          src={IMAGES.cartButtonIcon}
          alt=""
          aria-hidden="true"
          width={20}
          height={20}
          loading={eagerIcon ? 'eager' : 'lazy'}
          decoding={eagerIcon ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setIconFailed(true)}
          className="h-5 w-5 shrink-0 object-contain transition-transform duration-150 group-hover:scale-105"
        />
      )}
      <span className="leading-tight text-center">{label}</span>
    </a>
  );
}
