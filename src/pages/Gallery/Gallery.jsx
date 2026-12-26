import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import CtaBand from '../../components/CtaBand/CtaBand';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import GalleryCard from '../../components/GalleryCard/GalleryCard';
import { CloseIcon, NextIcon, PrevIcon } from '../../components/Icons/Icons';
import { galleryImages, galleryCategories } from '../../data/galleryData';
import './Gallery.css';

export function GalleryPage() {
  useSEO({ title: 'Wallpaper and Wall Panel Gallery | CreateYouWallpapers', description: 'Browse our gallery of wallpaper and wall panel installations for homes and commercial spaces in Hyderabad.' });
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const shown = filter === 'wall-panels' ? ['fluted-panels', '3d-panels'] : [filter];
  const filtered = filter === 'all' ? galleryImages : galleryImages.filter(i => shown.includes(i.category));

  const openLightbox = (index) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);
  const prevImage = () => setLightbox(prev => (prev > 0 ? prev - 1 : filtered.length - 1));
  const nextImage = () => setLightbox(prev => (prev < filtered.length - 1 ? prev + 1 : 0));

  useEffect(() => {
    if (lightbox === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowLeft') setLightbox(prev => (prev > 0 ? prev - 1 : filtered.length - 1));
      if (e.key === 'ArrowRight') setLightbox(prev => (prev < filtered.length - 1 ? prev + 1 : 0));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox, filtered.length]);

  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Gallery' }]} />

      <PageIntro
        title="Wallpaper and Wall Panel Gallery"
        desc="Browse our collection of 50+ real wallpaper, wall panel, and feature wall installations across Hyderabad."
        image="/gallery/wallpaper-display-wall-showroom.jpeg"
        imageAlt="Gallery Portfolio"
      />

      <section className="section section--flush"><div className="container">
        <div className="filters" role="group" aria-label="Filter photos">
          {galleryCategories.map(f => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              className={filter === f.id ? 'is-active' : ''}
              onClick={() => { setFilter(f.id); setLightbox(null); }}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="gallery-masonry">
          {filtered.map((item, idx) => (
            <button key={item.src} type="button" onClick={() => openLightbox(idx)}>
              <img src={item.src} alt={item.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </div></section>

      {lightbox !== null && filtered[lightbox] && (
        <div className="lightbox" onClick={closeLightbox} role="dialog" aria-modal="true" aria-label="Image lightbox">
          <button className="lightbox__close" onClick={closeLightbox} aria-label="Close"><CloseIcon size={26} /></button>
          <button className="lightbox__nav lightbox__nav--prev" onClick={e => { e.stopPropagation(); prevImage(); }} aria-label="Previous"><PrevIcon size={28} /></button>
          <div className="lightbox__content" onClick={e => e.stopPropagation()}>
            <img src={filtered[lightbox].src} alt={filtered[lightbox].alt} />
            <div className="lightbox__footer">
              <span className="lightbox__counter">{lightbox + 1} / {filtered.length}</span>
              <p className="lightbox__caption">{filtered[lightbox].alt}</p>
            </div>
          </div>
          <button className="lightbox__nav lightbox__nav--next" onClick={e => { e.stopPropagation(); nextImage(); }} aria-label="Next"><NextIcon size={28} /></button>
        </div>
      )}

      <CtaBand title="Like What You See?" text="Get a similar look for your space.">
        <Link to="/get-quote" className="btn btn--white">Get a Quote</Link>
      </CtaBand>
    </main>
  );
}

export function ProjectsPage() {
  useSEO({ title: 'Wallpaper and Wall Panel Projects | CreateYouWallpapers', description: 'Explore our completed wallpaper and wall panel projects across Hyderabad.' });
  const featuredProjects = galleryImages.filter(i => ['feature-walls', 'fluted-panels'].includes(i.category)).slice(0, 6);
  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Projects' }]} />

      <PageIntro
        title="Wallpaper and Wall Panel Projects"
        desc="Explore installations and transformations from our portfolio across homes, apartments, and commercial venues in Hyderabad."
        image="/gallery/designer-feature-wall-fluted.jpeg"
        imageAlt="Projects Portfolio"
        columns={[
          {
            title: 'Project Types',
            items: [
              'Luxury residential living rooms',
              'Feature TV entertainment units',
              'Master bedroom feature headboards',
              'Corporate reception backdrops',
            ],
          },
          {
            title: 'Our Craftsmanship',
            items: [
              'Precision pattern matching',
              'Flush joint edge detailing',
              'Concealed LED channel integration',
              'Clean, mess-free site execution',
            ],
          },
        ]}
      />

      <section className="section section--tint"><div className="container">
        <div className="grid grid--3">
          {featuredProjects.map(item => (
            <GalleryCard key={item.src} src={item.src} alt={item.alt} />
          ))}
        </div>
      </div></section>

      <CtaBand title="Start Your Project" text="Get in touch with our team for consultation and pricing.">
        <Link to="/get-quote" className="btn btn--white">Get a Quote</Link>
      </CtaBand>
    </main>
  );
}

export function BeforeAfterPage() {
  useSEO({ title: 'Before and After Wallpaper and Wall Panel Projects', description: 'See stunning wall transformations: before and after wallpaper and wall panel installations.' });
  const transformations = galleryImages.filter(i => i.category === 'feature-walls').slice(0, 4);
  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Before & After' }]} />

      <PageIntro
        title="Before and After Wall Transformations"
        desc="See how wallpaper and wall panels transform ordinary walls into extraordinary features."
        image="/gallery/luxury-marble-fluted-panel-living-room.jpeg"
        imageAlt="Wall Transformations"
        columns={[
          {
            title: 'The Transformation Process',
            items: [
              'Initial surface inspection & smoothing',
              'Custom layout & lighting preview',
              'Precision single-day installation',
              'Instant elevation of interior space',
            ],
          },
          {
            title: 'Material Combinations',
            items: [
              'Charcoal panels + warm cove lighting',
              'UV marble sheets + vertical flutes',
              'Textured 3D tiles + matte finishes',
              'Floral wallpapers + neutral trim',
            ],
          },
        ]}
      />

      <section className="section section--tint"><div className="container">
        <div className="grid grid--2">
          {transformations.map(item => (
            <GalleryCard key={item.src} src={item.src} alt={item.alt} aspect="1" />
          ))}
        </div>
      </div></section>

      <CtaBand title="Start Your Wall Transformation" text="Get a free consultation and see what's possible.">
        <Link to="/get-quote" className="btn btn--white">Get a Quote</Link>
      </CtaBand>
    </main>
  );
}
