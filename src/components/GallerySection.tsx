import { useState } from 'react';
import { motion } from 'motion/react';
import { Expand } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onSelectPhoto: (photo: GalleryPhoto) => void;
}

const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'Todos os Momentos' },
  { id: 'protocolo', label: 'Protocolo & Estado' },
  { id: 'galas', label: 'Galas & Cultura' },
  { id: 'televisao', label: 'Televisão & Fóruns' },
];

export function GallerySection({ onSelectPhoto }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryCategory>('all');

  const photos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  return (
    <section
      id="galeria"
      className="scroll-mt-16 bg-[#000068] text-[#F4F1EA] py-16 sm:py-20 lg:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <Reveal>
          {/* Header + Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-white/15">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C6A364] mb-3">
                Galeria · Portfólio Visual
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#F4F1EA]">
                Em palco
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#F4F1EA]/75 max-w-xl">
                Momentos de reconhecimento institucional, cerimónias oficiais, galas e
                emissões conduzidas ao longo da carreira.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar galeria de fotografias"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#000050] rounded-lg border border-white/15"
            >
              {GALLERY_FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[38px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364] ${
                      active
                        ? 'bg-[#C6A364] text-[#111110]'
                        : 'text-[#F4F1EA]/75 hover:text-[#F4F1EA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Dynamic Bento Grid (16 cells = 4 balanced rows on desktop) */}
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.22 }}
          className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 auto-rows-[230px] sm:auto-rows-[240px]"
        >
          {photos.map((photo, index) => {
            const isHeroTile =
              filter === 'all' ? Boolean(photo.featured) : index === 0;
            const isWideTile =
              filter === 'all' &&
              (photo.id === 'bienal-luanda' || photo.id === 'angola-brasil');

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(photo)}
                className={`group relative overflow-hidden rounded-xl bg-[#000050] border border-white/15 hover:border-[#C6A364]/60 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364] ${
                  isHeroTile
                    ? 'sm:col-span-2 sm:row-span-2'
                    : isWideTile
                    ? 'sm:col-span-2'
                    : ''
                }`}
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.title}
                  fallbackTitle={photo.title}
                  className={`w-full h-full object-cover ${
                    photo.objectPosition ?? 'object-top'
                  } transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
                />

                {/* Measured Scrim for 4.5:1 text legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-200"
                />

                {/* Expand Affordance */}
                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 w-8 h-8 rounded-md bg-black/55 border border-white/20 text-[#F4F1EA] flex items-center justify-center opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <Expand className="w-3.5 h-3.5" />
                </span>

                {/* Clean Unboxed Metadata Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-5 space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-medium text-[#C6A364]">
                    <span>{photo.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{photo.year}</span>
                  </div>
                  <h3
                    className={`font-serif font-normal text-[#F4F1EA] leading-snug ${
                      isHeroTile ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                    }`}
                  >
                    {photo.title}
                  </h3>
                  {isHeroTile && (
                    <p className="text-xs sm:text-sm text-[#F4F1EA]/85 line-clamp-2 max-w-lg">
                      {photo.event}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
