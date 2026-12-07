import { useState } from 'react';
import { motion } from 'motion/react';
import { INSTITUTIONS, type InstitutionGroup } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const GROUP_FILTERS: { id: InstitutionGroup; label: string }[] = [
  { id: 'all', label: 'Todas (14)' },
  { id: 'estado', label: 'Estado & Diplomacia' },
  { id: 'corporativo', label: 'Marcas & Cultura' },
];

export function InstitutionsSection() {
  const [group, setGroup] = useState<InstitutionGroup>('all');

  const items =
    group === 'all'
      ? INSTITUTIONS
      : INSTITUTIONS.filter((item) => item.group === group);

  return (
    <section
      id="instituicoes"
      className="scroll-mt-16 bg-[#F4F1EA] text-[#111110] py-16 sm:py-20 lg:py-28 border-b border-[#111110]/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[#111110]/15">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8B6B32] mb-3">
                Credibilidade Institucional & Corporativa
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#111110]">
                Instituições que confiaram
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#111110]/70 max-w-xl">
                Algumas das instituições públicas, missões diplomáticas e marcas nacionais
                que confiaram no seu trabalho.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar instituições"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE5DA] rounded-lg border border-[#111110]/10"
            >
              {GROUP_FILTERS.map((tab) => {
                const active = group === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGroup(tab.id)}
                    className={`min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000068] ${
                      active
                        ? 'bg-[#000068] text-[#F4F1EA] shadow-sm'
                        : 'text-[#111110]/70 hover:text-[#111110]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Clean Archival Grid of 14 Real Logos */}
        <motion.div
          key={group}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4"
        >
          {items.map((inst) => (
            <div
              key={inst.id}
              className="bg-white rounded-xl border border-[#111110]/10 hover:border-[#000068]/30 hover:shadow-sm p-4 sm:p-5 flex flex-col items-center justify-between gap-3.5 sm:gap-4 min-h-[140px] sm:min-h-[148px] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5"
            >
              <div className="flex-1 flex items-center justify-center w-full">
                <SafeImage
                  src={inst.src}
                  alt={inst.name}
                  fallbackTitle={inst.name}
                  className="max-h-14 sm:max-h-16 max-w-full w-auto object-contain"
                />
              </div>
              <p className="text-[11px] sm:text-xs text-center font-medium text-[#111110]/75 leading-snug">
                {inst.name}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
