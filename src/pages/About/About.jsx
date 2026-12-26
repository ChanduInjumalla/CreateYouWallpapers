import { Link } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import CtaBand from '../../components/CtaBand/CtaBand';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import ProcessSection from '../../components/ProcessSection/ProcessSection';

export default function About() {
  useSEO({ title: 'About CreateYouWallpapers | Wallpaper and Wall Panels', description: 'Learn about CreateYouWallpapers: premium wallpaper, wall panel, and interior surface solutions for homes and commercial spaces in Hyderabad.' });
  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'About' }]} />

      <PageIntro
        title="About CreateYouWallpapers"
        desc="CreateYouWallpapers brings together a curated collection of wallpapers, 3D wall panels, and decorative surface solutions, designed for homes, offices, and commercial spaces in Hyderabad. Our approach combines design consultation, material selection, and professional installation, ensuring every wall we work on is finished to the highest standard."
        image="/gallery/wallpaper-shop-rolls-collection.jpeg"
        imageAlt="Our Showroom & Studio"
        columns={[
          {
            title: 'Our Mission',
            items: [
              'Curate international quality wall coverings',
              'Provide end-to-end design & fitting services',
              'Deliver durable, visually stunning results',
              'Transparent pricing with no hidden charges',
            ],
          },
          {
            title: 'Showroom & Experience',
            items: [
              '500+ physical wallpaper roll catalogues',
              'Full-size 3D & fluted wall panel mockups',
              'Expert design consultants on site',
              'Take-home sample swatches available',
            ],
          },
        ]}
      />

      <section className="section section--tint">
        <div className="container">
          <div className="section-header">
            <h2>Our Studio &amp; Material Collections</h2>
            <p>Visit our showroom to see, touch, and experience hundreds of premium wallpaper rolls, fluted panels, and 3D textures in person.</p>
          </div>
          <div className="grid grid--3">
            {[
              { img: '/gallery/wallpaper-shop-rolls-collection.jpeg', title: 'Wallpaper Rolls & Catalogues', desc: 'Over 500+ designer wallpaper patterns available for immediate preview.' },
              { img: '/gallery/3d-wall-panel-showroom-display.jpeg', title: '3D Panel Displays', desc: 'Full-scale architectural mockups showing light and shadow play.' },
              { img: '/gallery/fluted-panel-samples-handheld.jpeg', title: 'Sample Swatches & Materials', desc: 'Touch and compare textures, finishes, and durability before you decide.' }
            ].map((item) => (
              <article key={item.title} className="picture">
                <img src={item.img} alt="" loading="lazy" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header"><h2>Our Services</h2></div>
          <div className="columns columns--3">
            {[
              { title: 'Wallpaper Selection & Installation', desc: '11 curated wallpaper styles, from floral to 3D, professionally installed in your space.', link: '/wallpapers' },
              { title: 'Wall Panel Solutions', desc: 'UV marble sheets, fluted panels, charcoal panels, PVC, and more, for walls that make a statement.', link: '/wall-panels' },
              { title: 'Surface & Flooring', desc: 'Wooden flooring, WPC/PVC flooring, artificial grass, and decorative surface finishes.', link: '/wooden-flooring' },
              { title: 'Design Consultation', desc: 'Expert advice on materials, patterns, colours, and finishes to match your room and vision.', link: '/get-quote' },
              { title: 'Feature Wall Design', desc: 'Create stunning focal points using wallpaper, panels, or mixed-material combinations.', link: '/feature-wall-design' },
              { title: 'Commercial Projects', desc: 'Wall solutions for offices, receptions, retail spaces, and commercial interiors.', link: '/commercial-wall-solutions' },
            ].map((s) => (
              <article key={s.title} className="column">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <Link to={s.link} className="text-link">Learn More</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ProcessSection />
      <CtaBand title="Ready to Get Started?" text="Get in touch for a free consultation on your wall project.">
        <Link to="/get-quote" className="btn btn--white">Get a Quote</Link>
        <Link to="/contact" className="btn btn--ghost">Contact Us</Link>
      </CtaBand>
    </main>
  );
}
