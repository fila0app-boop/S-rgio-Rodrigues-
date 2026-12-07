import { ArrowDown, ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_METRICS } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export function Hero() {
  return (
    <section
      id="topo"
      className="scroll-mt-16 bg-[#000068] text-[#F4F1EA] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-20">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy (zero-latency immediate render) */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1 lg:py-4">
            <div>
              <p className="text-[11px] sm:text-sm font-medium tracking-[0.14em] text-[#C6A364] uppercase mb-5 sm:mb-6">
                Locutor <span aria-hidden="true" className="mx-1.5 text-[#C6A364]/60">·</span> Apresentador de Televisão <span aria-hidden="true" className="mx-1.5 text-[#C6A364]/60">·</span> Mestre de Cerimónias
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-normal leading-[0.98] tracking-tight text-[#F4F1EA] max-w-xl">
                Sérgio Rodrigues
              </h1>

              <p className="mt-6 sm:mt-7 font-serif italic text-2xl sm:text-3xl leading-snug text-[#EAE5DA] max-w-xl">
                «A experiência que dá voz aos grandes momentos.»
              </p>

              <p className="mt-5 sm:mt-6 text-sm sm:text-base leading-relaxed text-[#F4F1EA]/80 max-w-[54ch]">
                Com 37 anos de carreira ininterrupta na Televisão Pública de Angola e nos
                principais palcos institucionais do país, une rigor protocolar, dicção
                exemplar e presença serena em cerimónias oficiais, galas e televisão em directo.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-white/15 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#contacto"
                className="min-h-[44px] inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#111110] bg-[#C6A364] hover:bg-[#d4b377] active:scale-[0.98] rounded-md transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1EA]"
              >
                <span>Solicitar Disponibilidade</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#galeria"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#F4F1EA]/90 hover:text-[#C6A364] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364] rounded-md"
              >
                <span>Ver Galeria em Palco</span>
                <ArrowDownRight className="w-4 h-4 text-[#C6A364]" />
              </a>
            </div>
          </div>

          {/* Right Column: Matched Height Editorial Portrait */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-auto lg:min-h-full rounded-xl overflow-hidden border border-[#C6A364]/40 bg-[#000050] shadow-lg shadow-black/20">
              <SafeImage
                src="/src/assets/images/hero_portrait_enhanced_1796659342765.jpg"
                alt="Retrato oficial de Sérgio Rodrigues em fato azul-marinho e gravata"
                loading="eager"
                fetchPriority="high"
                fallbackTitle="Sérgio Rodrigues"
                className="w-full h-full object-cover object-top"
              />
              {/* Subtle hairline framing accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 top-4 h-px bg-[#C6A364]/60"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-4 h-px bg-[#C6A364]/60"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#00003C]/90 via-[#000068]/30 to-transparent flex items-end p-5">
                <span className="text-xs tracking-wide text-[#F4F1EA]/95 font-medium">
                  Luanda, Angola · TPA & Cerimónias Oficiais
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Key Metrics Strip below the split */}
        <div className="mt-12 sm:mt-14 pt-8 border-t border-[#C6A364]/35 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 sm:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#C6A364] tabular-nums leading-none">
                  {metric.value}
                </span>
                <span className="text-[11px] sm:text-xs font-medium tracking-wider uppercase text-[#F4F1EA]/70">
                  {metric.unit}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#F4F1EA]/85 leading-snug max-w-[26ch]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Minimal Architectural Signature Band */}
      <div className="border-y border-[#C6A364]/25 bg-[#000050]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 py-4 flex items-center justify-center">
          <a
            href="#trajectoria"
            className="group inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-[#C6A364] hover:text-[#F4F1EA] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364] rounded-sm"
          >
            <span>Explorar</span>
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
