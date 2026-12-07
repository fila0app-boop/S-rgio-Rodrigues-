import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface PracticeAreasSectionProps {
  onOpenPhoto: (photoId: string) => void;
}

export function PracticeAreasSection({ onOpenPhoto }: PracticeAreasSectionProps) {
  const [activeId, setActiveId] = useState<string>(PRACTICE_AREAS[0].id);
  const activeArea =
    PRACTICE_AREAS.find((area) => area.id === activeId) ?? PRACTICE_AREAS[0];

  return (
    <section
      id="actuacao"
      className="scroll-mt-16 bg-[#000068] text-[#F4F1EA] py-16 sm:py-20 lg:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-white/15">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C6A364] mb-3">
                Competências & Especialidades
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#F4F1EA]">
                Áreas de actuação
              </h2>
            </div>
            <p className="text-sm text-[#F4F1EA]/75 max-w-md leading-relaxed">
              Quatro pilares complementares construídos entre a televisão pública em directo,
              o protocolo de Estado e a formação de comunicadores.
            </p>
          </div>
        </Reveal>

        {/* 2x2 Architectural Grid */}
        <Reveal delay={0.06}>
          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 sm:gap-y-10">
            {PRACTICE_AREAS.map((area) => {
              const isSelected = area.id === activeId;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveId(area.id)}
                  aria-pressed={isSelected}
                  className={`text-left pt-6 pb-2 border-t transition-[border-color,transform] duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364] rounded-sm ${
                    isSelected
                      ? 'border-[#C6A364]'
                      : 'border-[#C6A364]/35 hover:border-[#C6A364]/80'
                  }`}
                >
                  <div className="flex items-baseline gap-5 sm:gap-6">
                    <span
                      className={`font-mono text-sm tabular-nums transition-colors ${
                        isSelected ? 'text-[#C6A364]' : 'text-[#C6A364]/65'
                      }`}
                    >
                      {area.index}
                    </span>
                    <div className="space-y-2.5 flex-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-serif text-2xl sm:text-[1.75rem] font-normal text-[#F4F1EA] group-hover:text-[#C6A364] transition-colors">
                          {area.title}
                        </h3>
                        <span
                          className={`text-xs font-medium whitespace-nowrap transition-opacity ${
                            isSelected ? 'text-[#C6A364] opacity-100' : 'text-[#C6A364] opacity-75 group-hover:opacity-100'
                          }`}
                        >
                          {isSelected ? 'Em foco' : 'Explorar'}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base leading-relaxed text-[#F4F1EA]/80">
                        {area.summary}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Pillar Deep-Dive Bar with Smooth Crossfade */}
        <Reveal delay={0.1}>
          <div className="mt-10 sm:mt-12 p-6 sm:p-8 rounded-xl bg-[#000050] border border-[#C6A364]/30">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArea.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 space-y-2">
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#C6A364]">
                    {activeArea.index}. {activeArea.scopeLabel}
                  </p>
                  <h3 className="font-serif text-3xl font-normal text-[#F4F1EA]">
                    {activeArea.title}
                  </h3>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(activeArea.linkedPhotoId)}
                      className="min-h-[40px] inline-flex items-center gap-2 text-xs font-semibold text-[#C6A364] hover:text-[#F4F1EA] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364] rounded-sm"
                    >
                      <span>Ver registo fotográfico desta área</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ul className="space-y-3 divide-y divide-white/10">
                    {activeArea.highlights.map((bullet, idx) => (
                      <li
                        key={bullet}
                        className={`flex items-start gap-4 text-sm text-[#F4F1EA]/90 leading-relaxed ${
                          idx > 0 ? 'pt-3' : ''
                        }`}
                      >
                        <span className="font-mono text-xs text-[#C6A364] pt-0.5 tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
