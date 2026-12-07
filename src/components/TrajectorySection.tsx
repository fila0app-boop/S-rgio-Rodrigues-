import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, ChevronDown, Eye } from 'lucide-react';
import { TIMELINE_ITEMS, type TimelineEra } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface TrajectorySectionProps {
  onOpenPhoto: (photoId: string) => void;
}

const ERA_FILTERS: { id: TimelineEra; label: string }[] = [
  { id: 'all', label: 'Toda a Carreira' },
  { id: '1989-2000', label: '1989–2000' },
  { id: '2005-2021', label: '2005–2021' },
  { id: '2020-2025', label: '2020–2025' },
];

export function TrajectorySection({ onOpenPhoto }: TrajectorySectionProps) {
  const [selectedEra, setSelectedEra] = useState<TimelineEra>('all');
  const [expandedId, setExpandedId] = useState<string>('2025');

  const visibleItems =
    selectedEra === 'all'
      ? TIMELINE_ITEMS
      : TIMELINE_ITEMS.filter((item) => item.era === selectedEra);

  return (
    <section
      id="trajectoria"
      className="scroll-mt-16 bg-[#F4F1EA] text-[#111110] py-16 sm:py-20 lg:py-28 border-b border-[#111110]/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <Reveal>
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[#111110]/15">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8B6B32] mb-3">
                Sérgio Rodrigues · Portfólio Profissional
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#111110]">
                Trajectória Profissional
              </h2>
            </div>

            {/* Interactive Era Filter */}
            <div
              role="tablist"
              aria-label="Filtrar marcos por período"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE5DA] rounded-lg border border-[#111110]/10"
            >
              {ERA_FILTERS.map((era) => {
                const active = selectedEra === era.id;
                return (
                  <button
                    key={era.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedEra(era.id);
                      const firstMatch =
                        era.id === 'all'
                          ? TIMELINE_ITEMS[TIMELINE_ITEMS.length - 1]
                          : TIMELINE_ITEMS.find((i) => i.era === era.id);
                      if (firstMatch) setExpandedId(firstMatch.id);
                    }}
                    className={`min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000068] ${
                      active
                        ? 'bg-[#000068] text-[#F4F1EA] shadow-sm'
                        : 'text-[#111110]/70 hover:text-[#111110]'
                    }`}
                  >
                    {era.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Two-Column Editorial Split */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Monograph Summary */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-7 sm:space-y-8">
            <div>
              <div className="font-serif text-7xl sm:text-8xl font-normal text-[#9B7B42] tabular-nums leading-none">
                37
              </div>
              <p className="mt-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#111110]">
                Anos de carreira ininterrupta
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#111110]/80">
              Natural do Namibe, Sérgio Nelson Rodrigues entrou para a Televisão Pública de
              Angola em 1989. Foi o rosto de alguns dos programas mais marcantes da
              televisão angolana: <em className="font-serif text-lg not-italic font-semibold">Nós e a Noite</em>, líder de
              audiências durante dez anos, e o <em className="font-serif text-lg not-italic font-semibold">Janela Aberta</em>, que apresentou
              em directo durante 16 anos. Foi Director Geral de Conteúdos do Canal 1 da TPA
              e é o criador do formato <em className="font-serif text-lg not-italic font-semibold">Hora da Sorte</em>.
            </p>

            {/* Honour Callout Box */}
            <div className="p-6 rounded-xl bg-[#EAE5DA]/75 border border-[#9B7B42]/35 space-y-3 transition-colors duration-200 hover:border-[#9B7B42]/60">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#8B6B32]">
                <Award className="w-4 h-4 shrink-0" />
                <span>Distinção Presidencial · 2025</span>
              </div>
              <p className="font-serif text-xl font-medium leading-snug text-[#111110]">
                Medalha Comemorativa dos 50 Anos da Independência Nacional
              </p>
              <p className="text-sm text-[#111110]/75 leading-relaxed">
                Classe Paz e Desenvolvimento, imposta por Sua Excelência o Presidente da
                República, João Manuel Gonçalves Lourenço.
              </p>
              <button
                type="button"
                onClick={() => onOpenPhoto('medal-50-anos')}
                className="min-h-[40px] inline-flex items-center gap-2 pt-1 text-xs font-semibold text-[#8B6B32] hover:text-[#000068] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B32] rounded-sm"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Ver registo oficial da condecoração</span>
              </button>
            </div>
          </Reveal>

          {/* Right Interactive Timeline */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="divide-y divide-[#111110]/12 border-y border-[#111110]/12">
              {visibleItems.map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`py-4 sm:py-5 transition-colors duration-150 ${
                      isExpanded ? 'bg-[#EAE5DA]/45 px-3 -mx-3 rounded-lg' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? '' : item.id)}
                      aria-expanded={isExpanded}
                      className="w-full min-h-[44px] text-left group flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B32] rounded-md p-1 -m-1"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 flex-1 items-baseline">
                        <span className="sm:col-span-3 font-mono text-sm font-medium text-[#8B6B32] tabular-nums whitespace-nowrap">
                          {item.year}
                        </span>
                        <div className="sm:col-span-9 space-y-1">
                          <h3 className="font-sans text-base sm:text-[17px] font-semibold text-[#111110] group-hover:text-[#000068] transition-colors leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#111110]/55 font-medium">
                            {item.location}
                          </p>
                        </div>
                      </div>

                      <ChevronDown
                        className={`w-4 h-4 text-[#111110]/50 shrink-0 mt-1 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[#8B6B32]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-3.5 sm:pl-[25%] space-y-3"
                        >
                          <p className="text-sm leading-relaxed text-[#111110]/80">
                            {item.detail}
                          </p>
                          {item.linkedPhotoId && (
                            <button
                              type="button"
                              onClick={() => onOpenPhoto(item.linkedPhotoId!)}
                              className="min-h-[36px] inline-flex items-center gap-2 text-xs font-semibold text-[#8B6B32] hover:text-[#000068] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6B32] rounded-sm"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Abrir fotografia na galeria</span>
                            </button>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
