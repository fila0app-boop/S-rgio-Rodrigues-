import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import {
  ENGAGEMENT_ITEMS,
  ENGAGEMENT_TABS,
  type EngagementCategory,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface EngagementsSectionProps {
  onOpenPhoto: (photoId: string) => void;
}

const TAB_TO_PHOTO_ID: Record<EngagementCategory, string> = {
  ceremonies: 'bienal-luanda',
  resident: 'miss-angola',
  ambassador: 'ensa-ambassador',
};

export function EngagementsSection({ onOpenPhoto }: EngagementsSectionProps) {
  const [activeTab, setActiveTab] = useState<EngagementCategory>('ceremonies');

  const currentTabMeta =
    ENGAGEMENT_TABS.find((t) => t.id === activeTab) ?? ENGAGEMENT_TABS[0];
  const currentItems = ENGAGEMENT_ITEMS.filter(
    (item) => item.category === activeTab
  );

  return (
    <section
      id="cerimonias"
      className="scroll-mt-16 bg-[#F4F1EA] text-[#111110] py-16 sm:py-20 lg:py-28 border-b border-[#111110]/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <Reveal>
          {/* Header + Segmented Category Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[#111110]/15">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8B6B32] mb-3">
                Protocolo, Galas & Representação
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#111110]">
                {currentTabMeta.label}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Categorias de actuação em eventos e marcas"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE5DA] rounded-lg border border-[#111110]/10"
            >
              {ENGAGEMENT_TABS.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[38px] px-4 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#000068] ${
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

        {/* Content Split: Hairline Institutional List + Spotlight Visual */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            <div className="lg:col-span-7">
              <p className="text-sm sm:text-base text-[#111110]/75 leading-relaxed mb-7 sm:mb-8 max-w-2xl">
                {currentTabMeta.description}
              </p>

              <ul className="divide-y divide-[#111110]/12 border-y border-[#111110]/12">
                {currentItems.map((item, index) => (
                  <li
                    key={item.id}
                    className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#8B6B32] tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl font-normal text-[#111110]">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm text-[#111110]/60 sm:text-right pl-8 sm:pl-0">
                      {item.context}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Spotlight Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden bg-[#000068] border border-[#000068]/20 shadow-md shadow-black/10">
                <button
                  type="button"
                  onClick={() => onOpenPhoto(TAB_TO_PHOTO_ID[activeTab])}
                  aria-label={`Ampliar ${currentTabMeta.spotlightTitle}`}
                  className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#000050] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C6A364]"
                >
                  <SafeImage
                    src={currentTabMeta.spotlightPhoto}
                    alt={currentTabMeta.spotlightTitle}
                    fallbackTitle={currentTabMeta.spotlightTitle}
                    className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#000068]/85 text-[#F4F1EA] group-hover:bg-[#C6A364] group-hover:text-[#111110] transition-colors"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-6 text-[#F4F1EA] space-y-1.5">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#C6A364] font-medium">
                    Registo em Destaque
                  </p>
                  <h3 className="font-serif text-2xl font-normal text-[#F4F1EA]">
                    {currentTabMeta.spotlightTitle}
                  </h3>
                  <p className="text-sm text-[#F4F1EA]/80 leading-relaxed">
                    {currentTabMeta.spotlightCaption}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
