import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  photos: GalleryPhoto[];
  onClose: () => void;
  onNavigate: (photo: GalleryPhoto) => void;
}

export function LightboxModal({
  photo,
  photos,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const currentIndex = photo
    ? photos.findIndex((item) => item.id === photo.id)
    : -1;

  useEffect(() => {
    if (!photo) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && photos.length > 1) {
        const nextIdx = (currentIndex + 1) % photos.length;
        onNavigate(photos[nextIdx]);
      } else if (event.key === 'ArrowLeft' && photos.length > 1) {
        const prevIdx = (currentIndex - 1 + photos.length) % photos.length;
        onNavigate(photos[prevIdx]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [photo, currentIndex, photos, onClose, onNavigate]);

  const prevPhoto =
    photos.length > 0
      ? photos[(currentIndex - 1 + photos.length) % photos.length]
      : null;
  const nextPhoto =
    photos.length > 0 ? photos[(currentIndex + 1) % photos.length] : null;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || photos.length <= 1) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;

    if (deltaX > 48 && prevPhoto) {
      onNavigate(prevPhoto);
    } else if (deltaX < -48 && nextPhoto) {
      onNavigate(nextPhoto);
    }
  };

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={photo.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#000028]/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-8"
        >
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full max-w-5xl bg-[#000050] border border-white/15 rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 border-b border-white/15">
              <div
                aria-live="polite"
                className="flex flex-wrap items-center gap-2 text-xs text-[#F4F1EA]/80"
              >
                <span className="font-mono tabular-nums text-[#C6A364]">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(photos.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{photo.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{photo.year}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Fechar visualizador"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/10 text-[#F4F1EA] hover:bg-[#C6A364] hover:text-[#111110] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Media Canvas */}
            <div className="relative bg-[#00003C] flex items-center justify-center max-h-[65vh] sm:max-h-[70vh] overflow-hidden">
              <SafeImage
                src={photo.src}
                alt={photo.title}
                fallbackTitle={photo.title}
                loading="eager"
                className="max-h-[65vh] sm:max-h-[70vh] w-auto max-w-full object-contain"
              />

              {photos.length > 1 && prevPhoto && nextPhoto && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate(prevPhoto)}
                    aria-label="Fotografia anterior"
                    className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 border border-white/15 text-[#F4F1EA] hover:bg-[#C6A364] hover:text-[#111110] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate(nextPhoto)}
                    aria-label="Fotografia seguinte"
                    className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 border border-white/15 text-[#F4F1EA] hover:bg-[#C6A364] hover:text-[#111110] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A364]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Bar */}
            <div className="px-5 sm:px-6 py-4 sm:py-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#F4F1EA]">
                  {photo.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#F4F1EA]/80 mt-1">
                  {photo.event}
                </p>
              </div>
              <span className="hidden sm:inline text-xs text-[#F4F1EA]/55 whitespace-nowrap">
                ESC para fechar · Setas para navegar
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
