import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PREVIEW_CARDS, type PreviewCard } from '../data/productData';
import { SafeImage } from './SafeImage';

const SCROLL_SPEED_PX_PER_SEC = 38;

export function PreviewCarousel() {
  const [lightboxCard, setLightboxCard] = useState<PreviewCard | null>(null);

  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);

  useEffect(() => {
    let frameId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const track = trackRef.current;
      const firstSet = firstSetRef.current;

      if (track && firstSet) {
        const setWidth = firstSet.getBoundingClientRect().width;
        if (setWidth > 0) {
          offsetRef.current += SCROLL_SPEED_PX_PER_SEC * dt;
          if (offsetRef.current >= setWidth) {
            offsetRef.current -= setWidth;
          }
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }

      frameId = window.requestAnimationFrame(step);
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (!lightboxCard) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxCard(null);
      } else if (event.key === 'ArrowRight') {
        const nextIdx = lightboxCard.index % PREVIEW_CARDS.length;
        setLightboxCard(PREVIEW_CARDS[nextIdx]);
      } else if (event.key === 'ArrowLeft') {
        const prevIdx = (lightboxCard.index - 2 + PREVIEW_CARDS.length) % PREVIEW_CARDS.length;
        setLightboxCard(PREVIEW_CARDS[prevIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxCard]);

  const renderSlide = (card: PreviewCard, keyPrefix: string, isClone = false) => (
    <button
      key={`${keyPrefix}-${card.index}`}
      type="button"
      tabIndex={isClone ? -1 : undefined}
      onClick={() => setLightboxCard(card)}
      aria-label={isClone ? undefined : `Ampliar ficha ${card.index}`}
      className="block w-[70vw] max-w-[280px] shrink-0 overflow-hidden rounded-xl border border-[#0F2A43]/12 bg-white shadow-[0_8px_24px_-12px_rgba(15,42,67,0.2)] transition-transform duration-200 hover:scale-[1.015] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0E7C7B] sm:w-[280px]"
    >
      <SafeImage
        src={card.src}
        alt={`Vista previa ficha ${card.index} — ${card.category}`}
        width={620}
        height={876}
        loading="lazy"
        decoding="async"
        className="aspect-[620/876] w-full object-cover"
        fallbackLabel={`Ficha ${card.index}`}
        fallbackClassName="aspect-[620/876] w-full bg-[#EFE9DC]"
      />
    </button>
  );

  return (
    <div className="w-full">
      {/* Infinite continuous slow carousel — never pauses, images only */}
      <div className="relative w-full overflow-hidden py-2">
        <div
          ref={trackRef}
          className="flex w-max will-change-transform"
          style={{ transform: 'translate3d(0px, 0, 0)' }}
          aria-live="off"
        >
          <div ref={firstSetRef} className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5">
            {PREVIEW_CARDS.map((card) => renderSlide(card, 'primary'))}
          </div>
          <div className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5" aria-hidden="true">
            {PREVIEW_CARDS.map((card) => renderSlide(card, 'clone', true))}
          </div>
        </div>
      </div>

      {/* Lightbox modal */}
      {lightboxCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091B2C]/90 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada ficha ${lightboxCard.index}`}
          onClick={() => setLightboxCard(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#0F2A43]/10 px-4 py-3">
              <span className="text-xs font-bold text-[#0E7C7B] tabular-nums">
                Ficha {String(lightboxCard.index).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setLightboxCard(null)}
                aria-label="Cerrar vista ampliada"
                className="flex h-12 w-12 items-center justify-center rounded-lg text-[#0F2A43] hover:bg-[#EFE9DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7C7B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#F7F3EA] p-3">
              <SafeImage
                src={lightboxCard.src}
                alt={`Ficha ampliada ${lightboxCard.index}`}
                width={620}
                height={876}
                loading="eager"
                decoding="sync"
                className="mx-auto max-h-[68vh] w-auto rounded-lg object-contain shadow-sm"
                fallbackLabel={`Ficha ${lightboxCard.index}`}
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#0F2A43]/10 bg-white px-4 py-3">
              <button
                type="button"
                onClick={() =>
                  setLightboxCard(
                    PREVIEW_CARDS[
                      (lightboxCard.index - 2 + PREVIEW_CARDS.length) % PREVIEW_CARDS.length
                    ]
                  )
                }
                className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#0F2A43]/15 px-3 text-xs font-bold text-[#0F2A43] hover:bg-[#EFE9DC]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxCard(PREVIEW_CARDS[lightboxCard.index % PREVIEW_CARDS.length])
                }
                className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#0F2A43]/15 px-3 text-xs font-bold text-[#0F2A43] hover:bg-[#EFE9DC]"
              >
                <span>Siguiente</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
