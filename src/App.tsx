import { lazy, Suspense } from 'react';
import { Check, FileCheck2, Lock } from 'lucide-react';
import {
  BONUSES,
  FOUR_SIGNALS,
  IMAGES,
  PRICE_DISPLAY,
  REFERENCE_VALUE,
  SEMAFORO_ROWS,
  THREE_BENEFITS,
  type TrafficLevel,
} from './data/productData';
import { CheckoutButton } from './components/CheckoutButton';
import { SafeImage } from './components/SafeImage';

const PreviewCarousel = lazy(() =>
  import('./components/PreviewCarousel').then((m) => ({ default: m.PreviewCarousel }))
);
const SuperBonusSection = lazy(() =>
  import('./components/SuperBonusSection').then((m) => ({ default: m.SuperBonusSection }))
);
const TestimonialsSection = lazy(() =>
  import('./components/TestimonialsSection').then((m) => ({ default: m.TestimonialsSection }))
);
const FaqAccordion = lazy(() =>
  import('./components/FaqAccordion').then((m) => ({ default: m.FaqAccordion }))
);

function getDotColor(level: TrafficLevel) {
  if (level === 'rojo') return 'bg-[#C0392B]';
  if (level === 'amarillo') return 'bg-[#F2A900]';
  return 'bg-[#1E8449]';
}

const OFFER_INCLUDES: { text: string; highlight?: boolean }[] = [
  { text: 'Las 60 fichas visuales completas' },
  { text: 'Checklist Maestro de Visita' },
  { text: 'Las 12 Preguntas al Vendedor' },
  { text: 'Plantilla de Registro de Hallazgos' },
  { text: 'Guía de Negociación con Hallazgos' },
  { text: 'Semáforo de Bolsillo' },
  { text: 'Guía de Entrega de Apartamento Nuevo' },
  { text: 'Acceso inmediato por e-mail, en el celular y para imprimir' },
  { text: 'Acceso a futuras actualizaciones del material, sin costo extra', highlight: true },
  { text: 'Garantía de 7 días' },
];

const PAYMENT_METHODS = ['Nequi', 'Yape', 'MACH', 'Tarjeta', 'PayPal'];

export default function App() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F7F3EA] text-[#2B2B2B]">
      {/* 1. Faixa vermelha de urgência (sem preço) */}
      <div className="flex min-h-[36px] w-full items-center justify-center bg-[#C0392B] px-4 py-2 text-center text-white">
        <p className="font-display text-xs font-extrabold uppercase tracking-[0.08em] sm:text-sm">
          Oferta por tiempo limitado
        </p>
      </div>

      <main id="inicio">
        {/* 2. Título principal → mockup principal → subheadline curta (1 frase) → botão sem preço levando à oferta */}
        <section className="bg-[#0F2A43] px-4 pb-10 pt-7 text-center text-white sm:pb-14 sm:pt-10">
          <div className="mx-auto flex max-w-2xl flex-col items-center">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-md bg-[#0E7C7B] px-3 py-1 font-display text-xs font-extrabold uppercase tracking-[0.08em] text-white">
              <FileCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>60 Fichas Visuales</span>
            </div>

            <h1 className="font-display text-[clamp(1.95rem,5.4vw,3.3rem)] font-black uppercase leading-[1.03] tracking-[-0.02em] text-white [text-wrap:balance]">
              La pintura nueva puede estar escondiendo el problema.{' '}
              <span className="text-[#F2A900]">Revísalo antes de firmar.</span>
            </h1>

            <div className="my-5 aspect-square w-full max-w-[330px] sm:my-6 sm:max-w-[400px]">
              <SafeImage
                src={IMAGES.heroMockup}
                alt="Mockup principal de Detector de Fallas Ocultas"
                width={760}
                height={760}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="mx-auto h-full w-full object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.42)]"
                fallbackLabel="Detector de Fallas Ocultas — 60 fichas visuales"
                fallbackClassName="aspect-square w-full bg-[#173A5B] text-white/80"
              />
            </div>

            <p className="max-w-lg text-[16px] leading-relaxed text-white/90 sm:text-[17px]">
              Revisa una casa o apartamento usado en Colombia, Perú y Chile desde tu celular y
              detecta alertas antes de comprometer tu dinero.
            </p>

            <div className="mt-6 w-full max-w-md">
              <CheckoutButton
                label="QUIERO REVISAR ANTES DE FIRMAR"
                hrefOverride="#oferta"
                fullWidth
              />
            </div>
          </div>
        </section>

        {/* 3. Dor resumida: 2 frases + semáforo em 3 linhas + 4 señales em lista curta de 1 linha cada */}
        <section className="px-4 py-10 sm:py-14">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-center font-display text-[clamp(1.5rem,3.6vw,2.15rem)] font-black uppercase leading-[1.06] text-[#0F2A43] [text-wrap:balance]">
              En una visita de 20 minutos se escapan las fallas caras
            </h2>
            <p className="mt-3 text-center text-[15px] leading-relaxed text-[#2B2B2B] sm:text-[16px]">
              La pintura fresca y la buena luz distraen mientras los daños reales aparecen después
              de mudarte. Con estas fichas comparas lo que ves en segundos y decides con cabeza fría.
            </p>

            {/* Semáforo em 3 linhas */}
            <div className="mt-6 divide-y divide-[#0F2A43]/10 overflow-hidden rounded-xl border border-[#0F2A43]/12 bg-white">
              {SEMAFORO_ROWS.map((row) => (
                <div key={row.level} className="flex items-center gap-3 px-4 py-3 text-sm">
                  <span
                    className={`h-3 w-3 shrink-0 rounded-full ${row.colorClass}`}
                    aria-hidden="true"
                  />
                  <span className={`font-display text-xs font-extrabold uppercase w-20 shrink-0 ${row.textClass}`}>
                    {row.label}
                  </span>
                  <span className="leading-snug text-[#2B2B2B]">{row.meaning}</span>
                </div>
              ))}
            </div>

            {/* 4 señales em lista curta de 1 linha cada */}
            <p className="mt-7 font-display text-sm font-black uppercase tracking-[0.03em] text-[#0F2A43]">
              4 señales que muchos pasan por alto:
            </p>
            <ul className="mt-2.5 divide-y divide-[#0F2A43]/10 border-y border-[#0F2A43]/10">
              {FOUR_SIGNALS.map((signal) => (
                <li
                  key={signal.text}
                  className="flex items-center gap-3 py-2.5 text-[15px] leading-snug text-[#2B2B2B]"
                >
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${getDotColor(signal.level)}`}
                    aria-hidden="true"
                  />
                  <span>{signal.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Foto do homem com o entregável + 3 benefícios em tópicos curtos */}
        <section className="border-y border-[#0F2A43]/10 bg-white px-4 py-10 sm:py-14">
          <div className="mx-auto grid max-w-4xl items-center gap-7 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <div className="aspect-[3/4] overflow-hidden rounded-xl border border-[#0F2A43]/12 bg-[#F7F3EA]">
                <SafeImage
                  src={IMAGES.manHoldingGuide}
                  alt="Comprador sosteniendo la guía visual Detector de Fallas Ocultas"
                  width={900}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] h-full w-full object-cover"
                  fallbackLabel="Guía visual en mano"
                  fallbackClassName="aspect-[3/4] w-full bg-[#EFE9DC]"
                />
              </div>
            </div>

            <div className="md:col-span-7">
              <h2 className="font-display text-[clamp(1.45rem,3.4vw,2.05rem)] font-black uppercase leading-[1.08] text-[#0F2A43] [text-wrap:balance]">
                Revisa cada visita con método, sin saber de construcción
              </h2>
              <ul className="mt-5 space-y-3.5">
                {THREE_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-[16px] font-medium leading-snug text-[#2B2B2B]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0E7C7B] text-white">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Carrossel infinito das 7 fichas, sem texto longo ao redor */}
        <section id="vista-previa" className="bg-[#EFE9DC] py-10 sm:py-12">
          <h2 className="mb-5 px-4 text-center font-display text-[clamp(1.4rem,3.2vw,1.95rem)] font-black uppercase leading-tight text-[#0F2A43]">
            Míralas por dentro
          </h2>
          <Suspense fallback={<div className="h-[389px] w-full" aria-hidden="true" />}>
            <PreviewCarousel />
          </Suspense>
        </section>

        {/* 6. 6 bônus: capa grande + nome + 1 frase curta cada. Sem preço */}
        <section className="px-4 py-10 sm:py-14">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center font-display text-[clamp(1.5rem,3.6vw,2.2rem)] font-black uppercase leading-[1.06] text-[#0F2A43] [text-wrap:balance]">
              6 bonos incluidos sin costo extra
            </h2>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {BONUSES.map((bonus) => (
                <article
                  key={bonus.number}
                  className="flex flex-col rounded-xl border border-[#0F2A43]/12 bg-white p-4 sm:p-5"
                >
                  <div className="flex h-60 items-center justify-center rounded-lg bg-[#F7F3EA] p-2 sm:h-68">
                    <SafeImage
                      src={bonus.cover}
                      alt={`Portada del bono ${bonus.number}: ${bonus.title}`}
                      width={640}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain drop-shadow-[0_12px_18px_rgba(15,42,67,0.2)]"
                      fallbackLabel={bonus.title}
                      fallbackClassName="h-full w-full bg-[#EFE9DC]"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-base font-extrabold uppercase leading-tight text-[#0F2A43]">
                    {bonus.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-gray-500 tabular-nums sm:text-[13px]">
                    Valor <span className="line-through text-gray-500">{bonus.anchorValue}</span>{' '}
                    <span aria-hidden="true">·</span> Hoy:{' '}
                    <span className="font-bold text-[#0E7C7B]">GRATIS</span>
                  </p>
                  <p className="mt-1.5 text-sm leading-snug text-[#2B2B2B]">{bonus.shortLine}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Super Bono Premium — logo após os 6 bônus e antes dos depoimentos */}
        <Suspense fallback={<div className="min-h-[680px] w-full bg-[#0F2A43]" aria-hidden="true" />}>
          <SuperBonusSection />
        </Suspense>

        {/* Depoimentos — imediatamente antes do card da oferta */}
        <Suspense fallback={<div className="min-h-[480px] w-full bg-[#EFE9DC]" aria-hidden="true" />}>
          <TestimonialsSection />
        </Suspense>

        {/* 7. Card da oferta: lista completa + US$ 9.90 só aqui + botão "QUIERO ACCESO INMEDIATO" */}
        <section id="oferta" className="scroll-mt-4 bg-[#0F2A43] px-4 py-12 text-white sm:py-16">
          <div className="mx-auto max-w-xl">
            <div className="mx-auto mb-6 aspect-square w-full max-w-[440px] text-center">
              <SafeImage
                src={IMAGES.secondaryMockup}
                alt="Paquete completo Detector de Fallas Ocultas y 6 bonos"
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                className="mx-auto h-full w-full object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.45)]"
                fallbackLabel="60 Fichas Visuales + 6 Bonos"
                fallbackClassName="mx-auto aspect-square max-w-[440px] bg-[#173A5B] text-white/80"
              />
            </div>

            <div className="overflow-hidden rounded-2xl border-2 border-[#F2A900] bg-white text-[#2B2B2B] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.5)]">
              <div className="flex items-center justify-center gap-2.5 bg-[#F2A900] px-4 py-2.5 text-[#0F2A43]">
                <SafeImage
                  src={IMAGES.offerCardIcon}
                  alt=""
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-6 w-6 shrink-0 object-contain"
                  fallbackClassName="hidden"
                />
                <span className="font-display text-sm font-black uppercase tracking-[0.04em]">
                  Oferta completa · Plan único
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <h2 className="text-center font-display text-2xl font-black uppercase leading-tight text-[#0F2A43]">
                  Todo lo que recibes hoy
                </h2>

                <ul className="mt-5 space-y-2.5 border-y border-[#0F2A43]/10 py-5 text-sm sm:text-[15px]">
                  {OFFER_INCLUDES.map((item) => (
                    <li key={item.text} className="flex items-start gap-2.5 leading-snug">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7C7B]"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                      <span
                        className={item.highlight ? 'font-bold text-[#0F2A43]' : 'text-[#2B2B2B]'}
                      >
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="my-5 text-center">
                  <p className="text-sm font-medium text-[#2B2B2B]/65 tabular-nums">
                    Valor de referencia: <span className="line-through">{REFERENCE_VALUE}</span>
                  </p>
                  <p className="mt-1 font-display text-5xl font-black leading-none text-[#0F2A43] tabular-nums sm:text-[54px]">
                    {PRICE_DISPLAY}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.04em] text-[#0E7C7B]">
                    Pago único · Conversión automática a tu moneda
                  </p>
                </div>

                <CheckoutButton label="QUIERO ACCESO INMEDIATO" fullWidth />

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-semibold text-[#0F2A43]/80">
                  {PAYMENT_METHODS.map((method, idx) => (
                    <span key={method} className="inline-flex items-center gap-2">
                      <span>{method}</span>
                      {idx < PAYMENT_METHODS.length - 1 && (
                        <span className="text-[#0F2A43]/30" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-[#2B2B2B]/70">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-[#0E7C7B]" aria-hidden="true" />
                  <span>Pago seguro vía Hotmart · Entrega por e-mail</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Selo de garantia + 2 frases */}
        <section className="px-4 py-10 sm:py-12">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-xl border border-[#0E7C7B]/25 bg-white p-6 text-center sm:flex-row sm:gap-6 sm:text-left">
            <SafeImage
              src={IMAGES.guaranteeSeal}
              alt="Sello de garantía de 7 días Hotmart"
              width={264}
              height={264}
              loading="lazy"
              decoding="async"
              className="h-28 w-28 shrink-0 object-contain sm:h-32 sm:w-32"
              fallbackLabel="Garantía 7 días"
              fallbackClassName="h-28 w-28 bg-[#EFE9DC]"
            />
            <p className="text-[15px] leading-relaxed text-[#2B2B2B]">
              Tienes <strong className="font-semibold text-[#0F2A43]">7 días de garantía</strong>{' '}
              con respaldo de Hotmart para revisar todo el material con calma. Si no te resulta útil
              para tu próxima visita, solicitas el reembolso del 100% directamente en la plataforma.
            </p>
          </div>
        </section>

        {/* 9. FAQ curta: 5 perguntas, respostas de 1–2 frases */}
        <section id="preguntas" className="border-t border-[#0F2A43]/10 bg-white px-4 py-10 sm:py-14">
          <div className="mx-auto max-w-2xl">
            <h2 className="mb-6 text-center font-display text-[clamp(1.45rem,3.4vw,2rem)] font-black uppercase leading-tight text-[#0F2A43]">
              Preguntas frecuentes
            </h2>
            <Suspense fallback={<div className="min-h-[320px] w-full" aria-hidden="true" />}>
              <FaqAccordion />
            </Suspense>
          </div>
        </section>

        {/* 10. Botão final sem preço */}
        <section className="bg-[#0F2A43] px-4 py-10 text-center text-white sm:py-12">
          <div className="mx-auto max-w-md">
            <CheckoutButton label="QUIERO ACCESO INMEDIATO" fullWidth />
          </div>
        </section>
      </main>

      <footer className="bg-[#091B2C] px-4 py-6 text-center text-xs leading-relaxed text-white/60">
        <p className="mx-auto max-w-xl">
          Producto digital · Garantía 7 días Hotmart · Guía educativa de referencia; no reemplaza
          una inspección técnica profesional.
        </p>
      </footer>
    </div>
  );
}
