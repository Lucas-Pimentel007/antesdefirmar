import { useRef, useState } from 'react';
import { TESTIMONIALS } from '../data/productData';
import { SafeImage } from './SafeImage';

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const width = container.offsetWidth;
    if (width <= 0) return;
    const nextIndex = Math.round(container.scrollLeft / width);
    const clamped = Math.max(0, Math.min(TESTIMONIALS.length - 1, nextIndex));
    setActiveIndex(clamped);
  };

  const scrollToSlide = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(TESTIMONIALS.length - 1, index));
    container.scrollTo({
      left: clamped * container.offsetWidth,
      behavior: 'smooth',
    });
    setActiveIndex(clamped);
  };

  return (
    <section
      id="depoimentos"
      className="border-t border-[#0F2A43]/10 bg-[#EFE9DC] px-4 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center font-display text-[clamp(1.5rem,3.6vw,2.15rem)] font-black uppercase leading-[1.06] text-[#0F2A43] [text-wrap:balance]">
          Lo que dicen quienes ya revisaron con las fichas
        </h2>

        {/* Mobile: swipeable horizontal carousel (1 image per slide with indicator dots) */}
        <div className="mt-7 md:hidden">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto scroll-smooth"
          >
            {TESTIMONIALS.map((item) => (
              <div
                key={item.index}
                className="flex w-full shrink-0 snap-center items-center justify-center px-1"
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  width={640}
                  height={1138}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto h-[520px] w-auto max-w-full rounded-xl bg-transparent object-contain drop-shadow-[0_10px_20px_rgba(15,42,67,0.16)]"
                  fallbackLabel={item.alt}
                  fallbackClassName="aspect-[640/1138] h-[520px] w-auto rounded-xl bg-[#F7F3EA]"
                />
              </div>
            ))}
          </div>

          <div
            className="mt-2 flex items-center justify-center gap-0.5"
            role="tablist"
            aria-label="Seleccionar testimonio"
          >
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.index}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Ver testimonio ${item.index}`}
                onClick={() => scrollToSlide(idx)}
                className="flex min-h-[48px] min-w-[48px] items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7C7B]"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-200 ${
                    idx === activeIndex
                      ? 'w-7 bg-[#0E7C7B]'
                      : 'w-2.5 bg-[#0F2A43]/25 hover:bg-[#0F2A43]/45'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Desktop: 2x2 grid with equal heights and transparent background */}
        <div className="mt-8 hidden gap-6 md:grid md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <div key={item.index} className="flex items-center justify-center">
              <SafeImage
                src={item.src}
                alt={item.alt}
                width={640}
                height={1138}
                loading="lazy"
                decoding="async"
                className="mx-auto h-[500px] w-auto max-w-full rounded-xl bg-transparent object-contain drop-shadow-[0_10px_20px_rgba(15,42,67,0.16)] lg:h-[560px]"
                fallbackLabel={item.alt}
                fallbackClassName="aspect-[640/1138] h-[500px] w-auto rounded-xl bg-[#F7F3EA]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
