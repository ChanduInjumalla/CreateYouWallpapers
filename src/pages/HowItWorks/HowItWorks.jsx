import { Link } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import CtaBand from '../../components/CtaBand/CtaBand';
import { CheckIcon } from '../../components/Icons/Icons';
import PageIntro from '../../components/PageIntro/PageIntro';
import { getWhatsAppLink } from '../../data/business';
import './HowItWorks.css';

export default function HowItWorks() {
  useSEO({
    title: 'How It Works: The Wallpaper & Wall Panel Journey | CreateYouWallpapers Hyderabad',
    description: 'Learn how CreateYouWallpapers transforms your interior walls in 4 simple steps: Doorstep measurement, 3D mockup, factory precision printing, and 1-day installation.',
  });

  const steps = [
    {
      num: 1,
      title: 'Free Doorstep Measurement & Catalog Preview',
      tagline: 'No guesswork. Touch and feel real textures in your home lighting.',
      desc: 'Our interior wall stylist visits your home anywhere in Hyderabad with physical catalogs containing 500+ authentic samples (washable vinyl, textured canvas, fluted louvers, and UV marble). We capture precise laser measurements down to the millimeter.',
      points: [
        'Over 500+ live material samples brought to your home',
        'Laser distance measurement for zero sizing error',
        'Wall dampness & moisture surface test included',
        'Free design consultation with zero commitment',
      ],
      image: '/gallery/wallpaper-shop-collection-rolls.jpeg',
    },
    {
      num: 2,
      title: 'Personalized 3D Digital Room Mockup',
      tagline: 'See your chosen wallpaper on your actual wall before printing.',
      desc: 'Our graphic design studio takes high-resolution photos of your room and renders realistic 3D architectural mockups. You can test different pattern scales, adjust wallpaper cropping around TV units or AC vents, and approve the look with 100% confidence.',
      points: [
        'Photorealistic 3D render on your real room photo',
        'Custom color tone and pattern scale adjustments',
        'Seamless integration preview around TV, shelves & switches',
        'Unlimited revisions until you are completely satisfied',
      ],
      image: '/gallery/designer-feature-wall-fluted.jpeg',
    },
    {
      num: 3,
      title: 'Factory Precision Customization & Numbering',
      tagline: 'High-density European pigments & anti-humidity substrates.',
      desc: 'Once approved, your wallpapers and panels enter precision production. Custom murals are cut into sequentially numbered drops with overlap-and-trim technology, guaranteeing perfect seam alignment. Panels are precision mitered with matching corner profiles.',
      points: [
        'Commercial grade moisture-proof & anti-fungal substrates',
        'UV-cured pigment inks that never fade in sunlight',
        'Numbered panel sequence for foolproof assembly',
        'Thorough 14-point pre-dispatch quality inspection',
      ],
      image: '/gallery/luxury-marble-fluted-panel-living-room.jpeg',
    },
    {
      num: 4,
      title: '1-Day Master Installation & 10-Year Warranty',
      tagline: 'Zero dust, zero hassle, spotless clean handover.',
      desc: 'Our certified in-house master technicians arrive on time with specialized wallpaper adhesive, seam rollers, and laser alignment levels. Most accent walls are completed in 2 to 4 hours. We clean up all debris, inspect every seam, and handover with a 10-year warranty.',
      points: [
        'Completed in 2 to 4 hours (Full room in 1 day)',
        'Zero messy sanding dust; clean, quiet application',
        'Anti-bubble and hairline-invisible seam joints',
        '10-Year comprehensive warranty card issued on spot',
      ],
      image: '/gallery/luxury-fluted-panel-foyer.jpeg',
    },
  ];

  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'How It Works' }]} />

      <PageIntro
        title="How CreateYou Transforms Your Walls"
        desc="From doorstep sample selection to 1-day flawless installation across Hyderabad, here is how we deliver perfection without stress."
      />

      <ol className="container how">
        {steps.map((s) => (
          <li key={s.num} className="how__step">
            <div className="how__image"><img src={s.image} alt="" loading="lazy" /></div>
            <div className="how__body">
              <span className="how__number">{s.num}</span>
              <h2>{s.title}</h2>
              <p className="how__tagline">{s.tagline}</p>
              <p>{s.desc}</p>
              <ul className="check-list">
                {s.points.map((pt) => <li key={pt}><CheckIcon size={18} /> {pt}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <CtaBand
        title="Book Your Free Doorstep Visit Today"
        text="Our expert will bring catalogs and laser measuring tools to your home anywhere in Hyderabad."
      >
        <Link to="/get-quote" className="btn btn--white">Book Free Consultation</Link>
        <a
          href={getWhatsAppLink('Hi CreateYouWallpapers, I would like to schedule a free doorstep measurement and catalog visit for my home.')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--ghost"
        >
          WhatsApp Us
        </a>
      </CtaBand>
    </main>
  );
}
