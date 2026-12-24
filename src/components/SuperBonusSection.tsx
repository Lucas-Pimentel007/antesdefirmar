import { IMAGES } from '../data/productData';
import { CheckoutButton } from './CheckoutButton';
import { SafeImage } from './SafeImage';

export function SuperBonusSection() {
  return (
    <section
      id="super-bono"
      className="bg-[#0F2A43] px-4 py-12 text-white sm:py-16"
    >
      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border-2 border-[#F2A900] bg-[#133452] px-5 py-8 text-center shadow-[0_24px_56px_-18px_rgba(0,0,0,0.45)] sm:px-10 sm:py-11">
        {/* Selo âmbar */}
        <div className="mb-4 inline-flex items-center justify-center rounded-md bg-[#F2A900] px-4 py-1.5 font-display text-xs font-black uppercase tracking-[0.09em] text-[#0F2A43] sm:text-sm">
          Super Bono Premium
        </div>

        <h2 className="font-display text-[clamp(1.6rem,4vw,2.45rem)] font-black uppercase leading-[1.06] text-white [text-wrap:balance]">
          <span aria-hidden="true">🎁 </span>Y también recibirás 1 Super Bono Premium
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-[16px] leading-relaxed text-white/85 sm:text-[17px]">
          Un atlas visual para diferenciar problemas que parecen iguales, pero no lo son.
        </p>

        {/* Mockup grande e centralizado, fundo transparente, maior que as capas dos bônus comuns */}
        <div className="mx-auto my-7 flex aspect-square w-full max-w-[460px] items-center justify-center sm:my-8 sm:max-w-[540px]">
          <SafeImage
            src={IMAGES.superBonusMockup}
            alt="Mockup del Super Bono Premium: Atlas Comparativo de Señales Parecidas"
            width={840}
            height={840}
            loading="lazy"
            decoding="async"
            className="mx-auto h-full w-full bg-transparent object-contain drop-shadow-[0_22px_34px_rgba(0,0,0,0.48)]"
            fallbackLabel="Atlas Comparativo de Señales Parecidas"
            fallbackClassName="aspect-square w-full rounded-xl bg-[#0F2A43]/60 text-white/80"
          />
        </div>

        <h3 className="font-display text-[clamp(1.35rem,3vw,1.9rem)] font-black uppercase leading-tight text-[#F2A900] [text-wrap:balance]">
          Atlas Comparativo de Señales Parecidas
        </h3>

        <p className="mx-auto mt-2.5 max-w-xl text-[15px] leading-relaxed text-white/90 sm:text-[16px]">
          Compara señales similares lado a lado y reconoce sus diferencias con 20 comparaciones
          visuales de consulta práctica.
        </p>

        <p className="mx-auto mt-5 max-w-xl text-[15px] font-semibold leading-snug text-white sm:text-[16px]">
          <span aria-hidden="true">🔥 </span>Y lo mejor... Hoy lo recibirás{' '}
          <span className="text-[#F2A900]">GRATIS</span> junto con tu acceso al Detector de Fallas
          Ocultas.
        </p>

        <p className="mt-4 font-display text-lg font-extrabold uppercase tracking-[0.02em] text-white tabular-nums sm:text-xl">
          Valor{' '}
          <span className="text-white/65 line-through decoration-2">US$ 19.90</span>
          <span className="mx-2 text-white/40" aria-hidden="true">
            ·
          </span>
          <span className="text-[#F2A900]">Hoy: GRATIS</span>
        </p>

        <div className="mx-auto mt-7 max-w-md">
          <CheckoutButton label="QUIERO TODO EL CONTENIDO" hrefOverride="#oferta" fullWidth />
        </div>
      </div>
    </section>
  );
}
