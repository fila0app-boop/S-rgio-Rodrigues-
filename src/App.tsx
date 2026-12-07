import { useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/ContactSection';
import { EngagementsSection } from './components/EngagementsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InstitutionsSection } from './components/InstitutionsSection';
import { LightboxModal } from './components/LightboxModal';
import { PracticeAreasSection } from './components/PracticeAreasSection';
import { TrajectorySection } from './components/TrajectorySection';
import { GALLERY_PHOTOS, type GalleryPhoto } from './data/portfolioData';

const AMBASSADOR_SPOTLIGHT: GalleryPhoto = {
  id: 'ensa-ambassador',
  src: '/assets/portfolio/ensa-ambassador.jpg',
  title: 'Campanha Institucional ENSA',
  event: 'Embaixador de Marca · Seguros de Angola',
  category: 'galas',
  categoryLabel: 'Embaixador de Marca',
  year: 'Campanha Nacional',
};

export default function App() {
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const lightboxPhotos = useMemo(() => {
    if (activePhoto?.id === AMBASSADOR_SPOTLIGHT.id) {
      return [AMBASSADOR_SPOTLIGHT, ...GALLERY_PHOTOS];
    }
    return GALLERY_PHOTOS;
  }, [activePhoto]);

  const openPhotoById = (photoId: string) => {
    if (photoId === AMBASSADOR_SPOTLIGHT.id) {
      setActivePhoto(AMBASSADOR_SPOTLIGHT);
      return;
    }
    const found = GALLERY_PHOTOS.find((photo) => photo.id === photoId);
    if (found) {
      setActivePhoto(found);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#000068] text-[#F4F1EA]">
        <Header />
        <main id="conteudo-principal" className="flex-1">
          <Hero />
          <TrajectorySection onOpenPhoto={openPhotoById} />
          <PracticeAreasSection onOpenPhoto={openPhotoById} />
          <EngagementsSection onOpenPhoto={openPhotoById} />
          <GallerySection onSelectPhoto={setActivePhoto} />
          <InstitutionsSection />
          <ContactSection />
        </main>
        <Footer />

        <LightboxModal
          photo={activePhoto}
          photos={lightboxPhotos}
          onClose={() => setActivePhoto(null)}
          onNavigate={setActivePhoto}
        />
      </div>
    </MotionConfig>
  );
}
