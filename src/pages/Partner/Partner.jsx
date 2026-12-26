import { useState } from 'react';
import { useSEO } from '../../utils/seo';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import Field, { FormSuccess } from '../../components/Field/Field';
import { CheckIcon } from '../../components/Icons/Icons';
import PageIntro from '../../components/PageIntro/PageIntro';
import { getWhatsAppLink } from '../../data/business';
import './Partner.css';

const PERKS = [
  { title: 'Exclusive Trade Pricing', text: 'Attractive tiered B2B pricing and recurring project margins on all wallpaper rolls, custom murals, and 3D architectural panels.' },
  { title: 'Free Sample Box & Catalogs', text: 'Receive a complimentary luxury hardbound swatch box delivered to your studio with real textures, vinyls, and fluted louver finishes.' },
  { title: 'Priority Execution Slots', text: 'Guaranteed 24 to 48 hour installation slots with our most experienced in-house technicians, ensuring seamless handovers to your clients.' },
  { title: '3D CAD & Texture Library', text: 'Instant access to high-resolution seamless texture maps and SketchUp/3ds Max materials to incorporate directly into your client presentations.' },
];

const SUPPORT = [
  'Dedicated Key Account Manager for rapid quotations',
  'Custom digital 3D proofing for bespoke murals',
  'Free site visits with laser measurements on your behalf',
  '10-Year anti-termite and moisture warranty backstop',
];

export default function Partner() {
  useSEO({
    title: 'Become a Channel Partner: Architects & Interior Designers | CreateYouWallpapers',
    description: 'Partner program for Hyderabad architects, interior designers, and luxury builders. Exclusive trade pricing, sample boxes, 3D render files, and priority installation.',
  });

  const [form, setForm] = useState({
    name: '',
    firm: '',
    role: 'Interior Designer',
    phone: '',
    email: '',
    city: 'Hyderabad',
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
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Become a Partner' }]} />

      <PageIntro
        title="Partner with CreateYou Wallpapers"
        desc="Designed for Architects, Interior Designers, and General Contractors across Hyderabad. Enjoy wholesale trade margins, complimentary designer swatch kits, and dedicated master installation crews."
        image="/gallery/fluted-panels-closeup-colors.jpeg"
        imageAlt="Fluted panel finishes in wood, marble and solid colours"
      />

      <section className="section section--tint">
        <div className="container columns">
          {PERKS.map((perk) => (
            <div key={perk.title} className="column">
              <h2>{perk.title}</h2>
              <p>{perk.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="split__body">
            <h2>Join 150+ Top Hyderabad Design Studios</h2>
            <p className="partner-text">
              From luxury villas in Jubilee Hills to modern high-rises in Gachibowli, top interior design firms rely
              on CreateYouWallpapers for impeccable execution and zero hassle.
            </p>
            <ul className="check-list">
              {SUPPORT.map((item) => <li key={item}><CheckIcon size={18} /> {item}</li>)}
            </ul>
          </div>

          <div className="form-panel">
            {submitted ? (
              <FormSuccess title="Trade Application Received!">
                <p>Welcome, {form.name}. Our Designer Relations head will contact you and dispatch your complimentary sample box.</p>
                <a
                  href={getWhatsAppLink(`Hi CreateYouWallpapers, I registered as a Trade Partner (${form.role}). Firm: ${form.firm || 'Independent'}, Name: ${form.name}. Please connect and share the trade price list.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--full"
                >
                  Direct WhatsApp Connect
                </a>
              </FormSuccess>
            ) : (
              <>
                <h3>Register as a Channel Partner</h3>
                <p>Tell us about your studio to receive your free sample kit and trade price sheet.</p>
                <form onSubmit={handleSubmit} className="form">
                  <Field label="Your name *">
                    <input type="text" autoComplete="name" required value={form.name} onChange={set('name')} />
                  </Field>
                  <Field label="Firm / studio name">
                    <input type="text" autoComplete="organization" value={form.firm} onChange={set('firm')} />
                  </Field>
                  <div className="form__row">
                    <Field label="Professional role">
                      <select value={form.role} onChange={set('role')}>
                        <option value="Interior Designer">Interior Designer</option>
                        <option value="Architect">Architect</option>
                        <option value="Builder/Developer">Builder / Developer</option>
                        <option value="Contractor">Contractor / Project Manager</option>
                      </select>
                    </Field>
                    <Field label="Phone number *">
                      <input type="tel" autoComplete="tel" required placeholder="10-digit number" value={form.phone} onChange={set('phone')} />
                    </Field>
                  </div>
                  <Field label="Email address">
                    <input type="email" autoComplete="email" value={form.email} onChange={set('email')} />
                  </Field>
                  <button type="submit" className="btn btn--primary btn--full">Join Trade Program &amp; Get Sample Box</button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
