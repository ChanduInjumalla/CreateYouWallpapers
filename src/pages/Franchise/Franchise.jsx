import { useState } from 'react';
import { useSEO } from '../../utils/seo';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import Field, { FormSuccess } from '../../components/Field/Field';
import PageIntro from '../../components/PageIntro/PageIntro';
import { getWhatsAppLink } from '../../data/business';
import './Franchise.css';

const FIGURES = [
  { value: '35% to 45%', title: 'High Gross Margins', text: 'Direct factory supply chain delivers superior profit margins on wallpapers and fluted panels.' },
  { value: '₹5L to ₹10L', title: 'Low Capital Investment', text: 'Compact studio models (300 to 600 sq.ft) with zero heavy machinery required.' },
  { value: '100+ Leads/Mo', title: 'Central Digital Marketing', text: 'We generate verified homeowner inquiries across your designated territory in Telangana & AP.' },
];

const BENEFITS = [
  { title: 'Complete Showroom Experience Kit', text: 'Turnkey display stands, 500+ physical touch-and-feel sample books, illuminated lightboxes, and architectural mockups.' },
  { title: 'Technician & Sales Training', text: 'Comprehensive training for your staff on laser measurements, substrate recommendations, and flawless installation.' },
  { title: 'Fast 24-48h Central Dispatch', text: 'Central warehouse inventory in Hyderabad ensures immediate order fulfillment without tying up your working capital.' },
  { title: 'CRM & 3D Design Software', text: 'Access our proprietary digital catalog and 3D mockup generator to close deals on the spot with homeowners.' },
];

export default function Franchise() {
  useSEO({
    title: 'Own a Franchise: Interior Wallpaper & Panel Showroom | CreateYouWallpapers',
    description: 'Partner with Hyderabad’s fastest growing wallpaper and 3D wall panel brand. Proven high-margin retail model, full inventory and digital lead support.',
  });

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Hyderabad',
    location: '',
    investment: '5-10L',
    experience: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSubmitted(true);
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Own a Franchise' }]} />

      <PageIntro
        title="Own a CreateYou Franchise"
        desc="Join Hyderabad’s leading brand in designer wallpapers, fluted louvers, and 3D architectural panels. High margins, low inventory holding, and direct homeowner lead generation."
        image="/gallery/wallpaper-display-wall-showroom.jpeg"
        imageAlt="Wallpaper display wall in the showroom"
      />

      <section className="section section--green">
        <div className="container figures">
          {FIGURES.map((f) => (
            <div key={f.title}>
              <p className="figures__value">{f.value}</p>
              <h2>{f.title}</h2>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2>Why Franchise with CreateYouWallpapers?</h2>
            <div className="franchise-benefits">
              {BENEFITS.map((b) => (
                <div key={b.title} className="column">
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="form-panel">
            {submitted ? (
              <FormSuccess title="Application Submitted!">
                <p>Thank you, {form.name}. Our Head of Franchise Development will contact you within 24 hours.</p>
                <a
                  href={getWhatsAppLink(`Hi CreateYouWallpapers, I submitted a Franchise Application for ${form.location || 'Hyderabad'}. Name: ${form.name}, Phone: ${form.phone}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--full"
                >
                  Direct WhatsApp Chat
                </a>
              </FormSuccess>
            ) : (
              <>
                <h3>Apply for Franchise Partnership</h3>
                <p>Fill out the form below. Our expansion team will get in touch within 24 hours.</p>
                <form onSubmit={handleSubmit} className="form">
                  <Field label="Full name *">
                    <input type="text" autoComplete="name" required value={form.name} onChange={set('name')} />
                  </Field>
                  <Field label="Phone number *">
                    <input type="tel" autoComplete="tel" required placeholder="10-digit mobile number" value={form.phone} onChange={set('phone')} />
                  </Field>
                  <Field label="Email address">
                    <input type="email" autoComplete="email" value={form.email} onChange={set('email')} />
                  </Field>
                  <div className="form__row">
                    <Field label="Preferred city / area">
                      <input type="text" placeholder="e.g. Gachibowli" value={form.location} onChange={set('location')} />
                    </Field>
                    <Field label="Investment capacity">
                      <select value={form.investment} onChange={set('investment')}>
                        <option value="5-10L">₹5 Lakhs to ₹10 Lakhs</option>
                        <option value="10-20L">₹10 Lakhs to ₹20 Lakhs</option>
                        <option value="20L+">₹20 Lakhs+</option>
                      </select>
                    </Field>
                  </div>
                  <button type="submit" className="btn btn--primary btn--full">Submit Franchise Application</button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
