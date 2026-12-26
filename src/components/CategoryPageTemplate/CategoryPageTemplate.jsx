import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import Breadcrumbs from '../Breadcrumbs/Breadcrumbs';
import CategoryCard from '../CategoryCard/CategoryCard';
import FAQ from '../FAQ/FAQ';
import Field, { FormSuccess } from '../Field/Field';
import { CheckIcon, HeartIcon } from '../Icons/Icons';
import Trending from '../Trending/Trending';
import ConsultationModal from './ConsultationModal';
import { getWhatsAppLink } from '../../data/business';
import './CategoryPageTemplate.css';

const PROMISES = ['10-Year Warranty', '1-Day Fast Installation', '100% Quality Checks', 'Customisable Designs'];

// Specs are stored as "Size: 57 sq.ft roll • Washable Vinyl | Matte"
const tidy = (text) => text.split(/\s*[•|]\s*/).join(', ');

function PromoCard({ headline, subtext, ctaText, onClick }) {
  return (
    <div className="cat-note">
      <h3>{headline}</h3>
      <p>{subtext}</p>
      <div className="cat-note__actions">
        <button type="button" className="btn btn--white btn--sm" onClick={onClick}>{ctaText}</button>
      </div>
    </div>
  );
}

export default function CategoryPageTemplate({
  categoryData,
  breadcrumbItems,
  relatedCategories = [],
}) {
  const {
    categoryName,
    resultCount = '150+ Designs',
    h1,
    seoTitle,
    metaDescription,
    shortIntro,
    extendedIntro = [],
    trendingTitle,
    trendingSubtitle,
    trendingDesigns = [],
    designs = [],
    promotions = [],
    largeVisual,
    faqs = [],
  } = categoryData;

  // SEO
  useSEO({
    title: seoTitle || `${h1 || categoryName} | CreateYouWallpapers Hyderabad`,
    description: metaDescription || shortIntro || '',
  });

  // State
  const [readMoreExpanded, setReadMoreExpanded] = useState(false);
  const [favorites, setFavorites] = useState({});
  const [modalState, setModalState] = useState({
    isOpen: false,
    design: null,
    type: 'consultation',
  });

  // Large Quote Form State
  const [largeForm, setLargeForm] = useState({
    name: '',
    phone: '',
    email: '',
    room: categoryName,
    whatsappUpdates: true,
  });
  const [largeFormErrors, setLargeFormErrors] = useState({});
  const [largeFormSubmitted, setLargeFormSubmitted] = useState(false);

  // Toggle favorite heart
  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Open modal
  const openConsultation = (design, type = 'consultation') => {
    setModalState({ isOpen: true, design, type });
  };

  const closeConsultation = useCallback(() => setModalState((prev) => ({ ...prev, isOpen: false })), []);

  // Handle Large Form Submit
  const handleLargeFormSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!largeForm.name.trim()) errs.name = 'Please enter your name';
    if (!largeForm.phone.trim() || largeForm.phone.trim().length < 10) {
      errs.phone = 'Please enter a valid 10-digit number';
    }
    setLargeFormErrors(errs);

    if (Object.keys(errs).length === 0) {
      try {
        sessionStorage.setItem('cyw_quote_lead_' + Date.now(), JSON.stringify(largeForm));
      } catch { /* storage is optional */ }
      setLargeFormSubmitted(true);
    }
  };

  const promo1 = promotions[0] || {
    headline: 'Transform Your Walls Starting Today',
    subtext: 'Free doorstep design catalog preview & laser measurement across Hyderabad.',
    ctaText: 'Get Free Quote',
  };
  const promo2 = promotions[1] || {
    headline: 'Custom Sized Murals for Any Wall',
    subtext: 'No seam misalignment. Scaled precisely to your wall height and width.',
    ctaText: 'Book Consultation',
  };

  // Design cards, with three text cards placed between them
  const inserts = {
    3: <PromoCard key="promo-1" {...promo1} onClick={() => openConsultation(null, 'quote')} />,
    6: (
      <div key="promise" className="cat-note cat-note--tint">
        <h3>The CreateYou promise</h3>
        <ul className="check-list">
          {PROMISES.map((text) => <li key={text}><CheckIcon size={18} /> {text}</li>)}
        </ul>
        <div className="cat-note__actions">
          <button type="button" className="btn btn--primary btn--sm" onClick={() => openConsultation(null, 'quote')}>Get Free Quote</button>
          <Link to="/about" className="text-link">Know more</Link>
        </div>
      </div>
    ),
    9: <PromoCard key="promo-2" {...promo2} onClick={() => openConsultation(null, 'consultation')} />,
  };

  const setLarge = (key) => (e) => setLargeForm({ ...largeForm, [key]: e.target.value });

  return (
    <main>
      {breadcrumbItems && <Breadcrumbs items={breadcrumbItems} />}

      <section className="cat-intro"><div className="container">
        <div>
          <h1>{h1 || categoryName}</h1>
          <p className="cat-intro__count">Showing {resultCount}</p>
        </div>
        <div className="cat-intro__text">
          <p>{shortIntro}</p>
          {extendedIntro.length > 0 && (
            <>
              {readMoreExpanded && extendedIntro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <button
                type="button"
                className="text-link"
                onClick={() => setReadMoreExpanded(!readMoreExpanded)}
                aria-expanded={readMoreExpanded}
              >
                {readMoreExpanded ? 'Read Less' : 'Read More'}
              </button>
            </>
          )}
        </div>
      </div></section>

      {trendingDesigns.length > 0 && (
        <Trending
          title={trendingTitle || `Top Trending ${categoryName} Designs`}
          subtitle={trendingSubtitle || 'Design ideas selected by Hyderabad homeowners this month'}
          items={trendingDesigns.slice(0, 3).map((t) => ({ ...t, subtitle: tidy(t.subtitle), spec: tidy(t.spec || 'Premium Finish') }))}
          onSelect={(trend) => openConsultation(trend, 'quote')}
          cta="Enquire"
        />
      )}

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Browse All {categoryName} Designs</h2>
            <p>Click any design to book a consultation or receive an instant custom quote.</p>
          </div>
          <div className="cat-grid">
            {designs.flatMap((design, index) => [
              inserts[index],
              <article key={design.id} className="picture cat-design">
                <div className="cat-design__image">
                  <img src={design.image} alt={design.title} loading="lazy" />
                  <button
                    type="button"
                    className="cat-design__save"
                    onClick={(e) => toggleFavorite(design.id, e)}
                    aria-label={`Save ${design.title}`}
                    aria-pressed={Boolean(favorites[design.id])}
                  >
                    <HeartIcon filled={favorites[design.id]} />
                  </button>
                </div>
                <h3>{tidy(design.title)}</h3>
                <p className="picture__meta">{tidy(design.spec)}</p>
                <div className="cat-design__actions">
                  <button type="button" className="btn btn--primary btn--sm" onClick={() => openConsultation(design, 'quote')}>Get Quote</button>
                  <button type="button" className="btn btn--secondary btn--sm" onClick={() => openConsultation(design, 'consultation')}>Free Consultation</button>
                </div>
              </article>,
            ])}
          </div>
        </div>
      </section>

      <section className="cat-quote" aria-label="Request a quote"><div className="cat-quote__inner">
        <div className="cat-quote__image"><img
          src={largeVisual || '/gallery/luxury-marble-fluted-panel-living-room.jpeg'}
          alt={`${categoryName} interior room design`}
          loading="lazy"
        /></div>
        <div className="cat-quote__body">
          {largeFormSubmitted ? (
            <FormSuccess title="Quote Request Received!">
              <p>
                Thank you, <strong>{largeForm.name}</strong>. Our team in Hyderabad has received your request
                for <strong>{largeForm.room || categoryName}</strong>.
              </p>
              <a
                href={getWhatsAppLink(`Hi CreateYouWallpapers, I submitted a quote request on your website for ${largeForm.room || categoryName}. Name: ${largeForm.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                Chat with Us on WhatsApp
              </a>
            </FormSuccess>
          ) : (
            <>
              <h2>Designs for Every Budget</h2>
              <p className="cat-quote__text">Get your dream walls today. Let our experts help you.</p>
              <form onSubmit={handleLargeFormSubmit} noValidate className="form">
                <Field label="Name *" error={largeFormErrors.name}>
                  <input type="text" autoComplete="name" value={largeForm.name} onChange={setLarge('name')} />
                </Field>
                <div className="form__row">
                  <Field label="Phone number *" error={largeFormErrors.phone}>
                    <input type="tel" autoComplete="tel" value={largeForm.phone} onChange={setLarge('phone')} />
                  </Field>
                  <Field label="Email">
                    <input type="email" autoComplete="email" value={largeForm.email} onChange={setLarge('email')} />
                  </Field>
                </div>
                <Field label="Room or requirement">
                  <select value={largeForm.room} onChange={setLarge('room')}>
                    <option value={categoryName}>{categoryName}</option>
                    <option value="Living Room">Living Room Accent Wall</option>
                    <option value="Master Bedroom">Master Bedroom</option>
                    <option value="TV Feature Wall">TV Feature Wall &amp; Louvers</option>
                    <option value="Dining Room">Dining Room</option>
                    <option value="Foyer & Staircase">Foyer &amp; Staircase</option>
                    <option value="Full Home Makeover">Complete Home Makeover</option>
                  </select>
                </Field>
                <label className="checkbox">
                  <input
                    type="checkbox"
                    checked={largeForm.whatsappUpdates}
                    onChange={(e) => setLargeForm({ ...largeForm, whatsappUpdates: e.target.checked })}
                  />
                  Send me updates on WhatsApp
                </label>
                <button type="submit" className="btn btn--primary btn--full">Get Free Quote</button>
                <p className="form__note">
                  By submitting this form, you agree to the <Link to="/privacy-policy">privacy policy</Link> and{' '}
                  <Link to="/terms-and-conditions">terms and conditions</Link>.
                </p>
              </form>
            </>
          )}
        </div>
      </div></section>

      {faqs.length > 0 && (
        <FAQ
          items={faqs}
          title={`${categoryName} Questions & Answers`}
          text="Everything you need to know about material selection, maintenance, and Hyderabad installation."
          tint={false}
        />
      )}

      {relatedCategories.length > 0 && (
        <section className="section section--tint">
          <div className="container">
            <div className="section-header">
              <h2>Complementary Wall Treatments</h2>
              <p>Discover design styles that pair harmoniously with {categoryName}.</p>
            </div>
            <div className="grid grid--3 cat-related">
              {relatedCategories.map((rel) => (
                <CategoryCard key={rel.name} name={rel.name} url={rel.url || `/${rel.slug}`} image={rel.image} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ConsultationModal
        isOpen={modalState.isOpen}
        onClose={closeConsultation}
        design={modalState.design}
        categoryName={categoryName}
        modalType={modalState.type}
      />
    </main>
  );
}
