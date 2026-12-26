import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import Hero from '../../components/Hero/Hero';
import LeadForm from '../../components/LeadForm/LeadForm';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import ProcessSection from '../../components/ProcessSection/ProcessSection';
import FAQ from '../../components/FAQ/FAQ';
import GalleryCard from '../../components/GalleryCard/GalleryCard';
import CtaBand from '../../components/CtaBand/CtaBand';
import Field, { FormSuccess } from '../../components/Field/Field';
import { PhoneIcon, WhatsAppIcon } from '../../components/Icons/Icons';
import { wallpaperCategories } from '../../data/wallpapers';
import { wallPanelCategories } from '../../data/wallPanels';
import { rooms, faqs } from '../../data/siteData';
import { BUSINESS, getWhatsAppLink, getPhoneLink } from '../../data/business';
import './Home.css';

const WALL_STYLES = [
  {
    name: 'Wallpapers',
    shortDescription: '11 curated styles from floral to 3D, for every room and aesthetic.',
    url: '/wallpapers',
    image: '/gallery/peacock-wallpaper-vintage.jpeg',
  },
  {
    name: '3D Wall Panels',
    shortDescription: 'UV marble, fluted, charcoal, PVC, and more premium surface panels.',
    url: '/wall-panels',
    image: '/gallery/luxury-fluted-panel-foyer.jpeg',
  },
  {
    name: 'Surface & Flooring Solutions',
    shortDescription: 'Wooden flooring, WPC/PVC options, artificial grass, and more.',
    url: '/wooden-flooring',
    image: '/gallery/wpc-fluted-panel-wood-colors.jpeg',
  },
];

const TRANSFORMATIONS = [
  { src: '/gallery/marble-fluted-panel-feature-wall.jpeg', alt: 'Living Room Feature Wall' },
  { src: '/gallery/3d-wave-panel-bedroom-design.jpeg', alt: 'Bedroom 3D Wave Panel' },
  { src: '/gallery/marble-fluted-panel-tv-wall.jpeg', alt: 'Marble & Fluted TV Unit' },
  { src: '/gallery/luxury-fluted-panel-foyer.jpeg', alt: 'Luxury Foyer Wall' },
  { src: '/gallery/3d-diamond-panel-installation.jpeg', alt: '3D Diamond Panel Installation' },
  { src: '/gallery/tropical-palace-wallpaper-mural.jpeg', alt: 'Tropical Wallpaper Accent' },
];

export default function Home() {
  useSEO({
    title: 'Wallpaper and Wall Panel Designs in Hyderabad | CreateYouWallpapers',
    description: 'Premium wallpaper, 3D wall panels, and interior surface solutions for homes and commercial spaces in Hyderabad. Explore designs and get a free consultation.',
  });

  const [showLead, setShowLead] = useState(false);
  const lastClosedRef = useRef(Date.now());

  // Initial popup on page load after 3 seconds
  useEffect(() => {
    try {
      if (sessionStorage.getItem('cyw_lead_submitted')) return;
    } catch {}

    const timer = setTimeout(() => {
      try {
        if (!sessionStorage.getItem('cyw_lead_submitted')) {
          setShowLead(true);
        }
      } catch {
        setShowLead(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Recurring popup every 15 seconds while browsing or scrolling when closed
  useEffect(() => {
    if (showLead) return;

    try {
      if (sessionStorage.getItem('cyw_lead_submitted')) return;
    } catch {}

    // Time-based trigger: shows every 15 seconds after being closed
    const intervalTimer = setTimeout(() => {
      try {
        if (!sessionStorage.getItem('cyw_lead_submitted')) {
          setShowLead(true);
        }
      } catch {
        setShowLead(true);
      }
    }, 15000);

    // Scroll-based trigger: while user is scrolling, re-trigger if 15s have elapsed
    const handleScroll = () => {
      if (Date.now() - lastClosedRef.current >= 15000) {
        try {
          if (!sessionStorage.getItem('cyw_lead_submitted')) {
            setShowLead(true);
          }
        } catch {
          setShowLead(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(intervalTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [showLead]);

  const openLead = () => setShowLead(true);
  const closeLead = () => {
    lastClosedRef.current = Date.now();
    setShowLead(false);
  };

  return (
    <main>
      <Hero onOpenConsultation={openLead} />

      {showLead && <LeadForm onClose={closeLead} />}

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Choose Your Wall Style</h2>
            <p>Whether you're looking for wallpaper, 3D wall panels, or surface finishes, explore our curated collections designed for every space.</p>
          </div>
          <div className="home-styles">
            {WALL_STYLES.map((s) => <CategoryCard key={s.url} {...s} />)}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-header">
            <h2>Wallpaper Styles</h2>
            <p>Patterns and textures that change the visual character of a room. Explore our complete wallpaper collection.</p>
          </div>
          <div className="grid grid--4">
            {wallpaperCategories.slice(0, 8).map((w) => <CategoryCard key={w.id} {...w} />)}
          </div>
          <div className="section-more">
            <Link to="/wallpapers" className="btn btn--secondary">View All Wallpaper Designs</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>3D Wall Panels &amp; Surface Solutions</h2>
            <p>Engineered panels and decorative surfaces that create depth, texture, and architectural character.</p>
          </div>
          <div className="home-panels">
            <CategoryCard
              name="UV Marble Sheets"
              shortDescription="High-gloss marble-look panels for luxury interiors."
              url="/uv-marble-sheets"
              image="/gallery/luxury-marble-fluted-panel-living-room.jpeg"
            />
            {wallPanelCategories.slice(1, 5).map((p) => (
              <CategoryCard key={p.id} name={p.name} url={p.url} image={p.image} />
            ))}
          </div>
          <div className="section-more">
            <Link to="/wall-panels" className="btn btn--secondary">Explore All Wall Panels</Link>
          </div>
        </div>
      </section>

      <section className="section section--flush">
        <div className="container">
          <div className="section-header">
            <h2>Designed for Every Room</h2>
            <p>See how wallpapers and wall panels transform living rooms, bedrooms, kitchens, and more.</p>
          </div>
          <div className="grid grid--4">
            {rooms.slice(0, 8).map((r) => <CategoryCard key={r.id} {...r} arch />)}
          </div>
          <div className="section-more">
            <Link to="/rooms" className="btn btn--secondary">Browse Room Ideas</Link>
          </div>
        </div>
      </section>

      <section className="section section--green">
        <div className="container">
          <div className="section-header">
            <h2>Recent Wall Transformations</h2>
            <p>Explore installations and design projects from our portfolio.</p>
          </div>
          <div className="home-gallery">
            {TRANSFORMATIONS.map((item) => (
              <GalleryCard key={item.src} {...item} aspect="auto" />
            ))}
          </div>
          <div className="section-more">
            <Link to="/gallery" className="btn btn--white">View Gallery</Link>
          </div>
        </div>
      </section>

      <ProcessSection />

      <CtaBand
        title="Ready to Transform Your Walls?"
        text="Get a free consultation and expert advice on the best wallpaper or wall panel for your space."
      >
        <Link to="/get-quote" className="btn btn--white">Get a Quote</Link>
        <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">WhatsApp Us</a>
        <a href={getPhoneLink()} className="btn btn--ghost">Call Now</a>
      </CtaBand>

      <section className="section section--tint" id="home-contact">
        <div className="container split">
          <div>
            <h2>Tell Us About Your Wall</h2>
            <p className="home-contact__text">Share your room details, preferred style, and project requirements. Our team will get back to you with personalised recommendations and a quote.</p>
            <ul className="home-contact__links">
              <li><a href={getPhoneLink()}><PhoneIcon /> {BUSINESS.phone}</a></li>
              <li><a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp Us</a></li>
            </ul>
          </div>
          <div className="form-panel">
            <HomeQuoteForm />
          </div>
        </div>
      </section>

      <FAQ items={faqs.slice(0, 6)} title="Common Questions" tint={false} />
    </main>
  );
}

function HomeQuoteForm() {
  const [form, setForm] = useState({ name: '', phone: '', location: '', room: '', product: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.phone.trim() || form.phone.trim().length < 10) e.phone = 'Please enter a valid phone number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    console.log('Home quote form:', form);
    setSubmitted(true);
  };

  const set = (key) => (ev) => setForm({ ...form, [key]: ev.target.value });

  if (submitted) {
    return (
      <FormSuccess title="Thank You!">
        <p>We've received your enquiry and will contact you soon.</p>
        <Link to="/wallpapers" className="btn btn--primary">Explore Designs</Link>
      </FormSuccess>
    );
  }

  return (
    <>
      <h3>Request a Quote</h3>
      <form onSubmit={handleSubmit} noValidate className="form">
        <div className="form__row">
          <Field label="Your name *" error={errors.name}>
            <input type="text" autoComplete="name" value={form.name} onChange={set('name')} />
          </Field>
          <Field label="Phone / WhatsApp *" error={errors.phone}>
            <input type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />
          </Field>
        </div>
        <div className="form__row">
          <Field label="Location">
            <input type="text" value={form.location} onChange={set('location')} />
          </Field>
          <Field label="Room type">
            <select value={form.room} onChange={set('room')}>
              <option value="">Select</option>
              <option>Living Room</option>
              <option>Bedroom</option>
              <option>Kids Room</option>
              <option>Kitchen</option>
              <option>TV Wall</option>
              <option>Office</option>
              <option>Commercial</option>
              <option>Other</option>
            </select>
          </Field>
        </div>
        <Field label="Product interest">
          <select value={form.product} onChange={set('product')}>
            <option value="">Select</option>
            <option>Wallpaper</option>
            <option>Wall Panels</option>
            <option>Flooring</option>
            <option>Surface Finishes</option>
            <option>Custom Design</option>
            <option>Not sure, need advice</option>
          </select>
        </Field>
        <Field label="Tell us about your project">
          <textarea rows={3} value={form.message} onChange={set('message')} />
        </Field>
        <button type="submit" className="btn btn--primary btn--full">Request a Quote</button>
        <p className="form__note">Your information is safe and will only be used for your enquiry.</p>
      </form>
    </>
  );
}
