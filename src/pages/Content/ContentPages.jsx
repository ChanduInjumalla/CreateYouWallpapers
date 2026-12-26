import { Link } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import CtaBand from '../../components/CtaBand/CtaBand';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import FAQ from '../../components/FAQ/FAQ';
import { faqs } from '../../data/siteData';

export function InspirationPage() {
  useSEO({ title: 'Wallpaper and Wall Panel Inspiration | CreateYouWallpapers', description: 'Find inspiration for your wall project: browse wallpaper and wall panel ideas by room, style, material, and trend.' });
  const articles = [
    { title: 'How to Choose Wallpaper for Your Living Room', cat: 'Room Guide', image: '/images/hero/hero-wallpaper-living.jpg' },
    { title: 'Top 5 Wall Panel Trends for Modern Homes', cat: 'Trends', image: '/gallery/luxury-fluted-panel-foyer.jpeg' },
    { title: 'Fluted Panels: The New Feature Wall Favourite', cat: 'Material Guide', image: '/gallery/fluted-panels-closeup-colors.jpeg' },
    { title: 'Creating a Statement TV Wall', cat: 'Room Guide', image: '/gallery/marble-fluted-panel-tv-wall.jpeg' },
    { title: 'Nature-Inspired Wallpaper Ideas', cat: 'Style Guide', image: '/gallery/tropical-palace-wallpaper-mural.jpeg' },
    { title: 'UV Marble Sheets: Luxury Without the Weight', cat: 'Material Guide', image: '/gallery/luxury-marble-fluted-panel-living-room.jpeg' },
  ];
  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Inspiration' }]} />

      <PageIntro
        title="Wallpaper and Wall Panel Inspiration"
        desc="Discover design ideas, room guides, and material insights to inspire your next wall project."
        image="/gallery/tropical-leaf-wallpaper-green.jpeg"
        imageAlt="Design Inspiration"
        columns={[
          {
            title: 'Design Themes',
            items: [
              'Modern minimalist aesthetics',
              'Biophilic & botanical motifs',
              'Monochrome & geometric drama',
              'Opulent marble & metallic finishes',
            ],
          },
          {
            title: 'Room Guides',
            items: [
              'Living room entertainment walls',
              'Tranquil master bedroom suites',
              'Statement powder rooms & foyers',
              'Executive corporate receptions',
            ],
          },
        ]}
      />

      <section className="section section--tint"><div className="container">
        <div className="grid grid--3">{articles.map((a) => (
          <article key={a.title} className="picture">
            <img src={a.image} alt="" loading="lazy" />
            <p className="picture__meta">{a.cat}</p>
            <h3>{a.title}</h3>
            <Link to="/get-quote" className="text-link">Ask Our Team</Link>
          </article>
        ))}</div>
      </div></section>
    </main>
  );
}

export function BlogPage() {
  useSEO({ title: 'Wallpaper and Wall Panel Ideas, Guides and Tips', description: 'Expert guides, design tips, and ideas for wallpaper and wall panels. CreateYouWallpapers blog.' });
  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Blog' }]} />

      <PageIntro
        title="Wallpaper and Wall Panel Blog"
        desc="Guides, tips, and design ideas to help you make the most of your walls."
        image="/gallery/wallpaper-showroom-abstract-wave.jpeg"
        imageAlt="Wallpaper & Wall Panels Blog"
        columns={[
          {
            title: 'Popular Topics',
            items: [
              'Surface preparation & wall primers',
              'Wallpaper vs wall panel comparisons',
              'Care, cleaning & maintenance guides',
              'Moisture & climate considerations',
            ],
          },
          {
            title: 'Expert Advice',
            items: [
              'Choosing textures for artificial lighting',
              'Creating illusion of height and space',
              'Selecting child- & pet-friendly materials',
              'Commercial wear layer standards',
            ],
          },
        ]}
      />

      <section className="section section--tint"><div className="container">
        <div className="grid grid--3">{[
          { title: 'How to Prepare Walls Before Wallpaper Installation', cat: 'Installation', image: '/gallery/wallpaper-shop-collection-rolls.jpeg' },
          { title: 'Wallpaper vs Wall Panels: Which is Right for You?', cat: 'Guide', image: '/gallery/backlit-panel-closeup-detail.jpeg' },
          { title: 'Maintaining Your Wallpaper: Care Tips', cat: 'Maintenance', image: '/gallery/peacock-wallpaper-design-warm.jpeg' },
          { title: 'Choosing Wall Panels for Humid Rooms', cat: 'Guide', image: '/gallery/3d-floral-wall-panel-white.jpeg' },
          { title: 'Bedroom Accent Wall Ideas', cat: 'Room Ideas', image: '/gallery/3d-wave-panel-bedroom-design.jpeg' },
          { title: 'Commercial Wall Design: First Impressions Matter', cat: 'Commercial', image: '/gallery/backlit-wall-panel-installation.jpeg' },
        ].map((a) => (
          <article key={a.title} className="picture">
            <img src={a.image} alt="" loading="lazy" />
            <p className="picture__meta">{a.cat}</p>
            <h3>{a.title}</h3>
            <Link to="/contact" className="text-link">Ask Our Team</Link>
          </article>
        ))}</div>
      </div></section>
    </main>
  );
}

export function FAQPage() {
  useSEO({ title: 'Wallpaper and Wall Panel FAQs | CreateYouWallpapers', description: 'Answers to common questions about wallpaper, wall panels, installation, selection, and service areas.' });
  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'FAQ' }]} />

      <PageIntro
        title="Wallpaper and Wall Panel FAQs"
        desc="Answers to common questions about wallpaper selection, wall panel materials, installation timelines, pricing, and service areas in Hyderabad."
        image="/gallery/fluted-panel-samples-handheld.jpeg"
        imageAlt="Fluted wall panel samples"
      />

      <FAQ items={faqs} title="Frequently Asked Questions" />
      <CtaBand title="Still Have Questions?" text="Contact us and our team will be happy to help.">
        <Link to="/contact" className="btn btn--white">Contact Us</Link>
      </CtaBand>
    </main>
  );
}
