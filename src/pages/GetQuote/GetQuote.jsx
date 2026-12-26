import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import Field from '../../components/Field/Field';
import { getWhatsAppLink } from '../../data/business';

export default function GetQuote() {
  useSEO({ title: 'Get a Quote | CreateYouWallpapers Hyderabad', description: 'Request a free quote for wallpaper, wall panels, or interior surface solutions. Share your requirements and our team will respond promptly.' });
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', email: '', locality: '', room: '', product: '', wall: '', contact: '', message: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.phone.trim() || form.phone.length < 10) e.phone = 'Please enter a valid phone number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    console.log('Quote form submitted:', form);
    navigate('/thank-you');
  };

  const u = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Get a Quote' }]} />

      <PageIntro
        title="Get a Quote for Wallpaper or Wall Panels"
        desc="Tell us about your project and we'll get back to you with a personalised recommendation and quote for materials and installation in Hyderabad."
        image="/gallery/luxury-fluted-panel-feather-wall.jpeg"
        imageAlt="Get a Quote for Wall Transformation"
        columns={[
          {
            title: 'What to Expect',
            items: [
              'Same-day response on WhatsApp or call',
              'Design catalog recommendations for your room',
              'Accurate transparent cost estimate',
              'Free on-site measurement & sample preview',
            ],
          },
          {
            title: 'Why CreateYouWallpapers',
            items: [
              '500+ premium designs available',
              'Experienced installation specialists',
              'Seamless edge finish guaranteed',
              'Complete material warranty',
            ],
          },
        ]}
      />

      <section className="section section--tint"><div className="container split">
        <h2>Tell Us About Your Project</h2>
        <div className="form-panel"><form onSubmit={handleSubmit} noValidate className="form">
          <Field label="Your name *" error={errors.name}><input type="text" value={form.name} onChange={u('name')} /></Field>
          <Field label="Phone / WhatsApp *" error={errors.phone}><input type="tel" value={form.phone} onChange={u('phone')} /></Field>
          <Field label="Email (optional)"><input type="email" value={form.email} onChange={u('email')} /></Field>
          <div className="form__row">
            <Field label="Locality"><input type="text" value={form.locality} onChange={u('locality')} placeholder="Area / Locality" /></Field>
            <Field label="Room type"><select value={form.room} onChange={u('room')}><option value="">Select</option><option>Living Room</option><option>Bedroom</option><option>Kids Room</option><option>Dining Room</option><option>TV Wall</option><option>Pooja Room</option><option>Home Office</option><option>Foyer</option><option>Commercial</option><option>Other</option></select></Field>
          </div>
          <Field label="Product interest"><select value={form.product} onChange={u('product')}><option value="">Select</option><option>Wallpaper</option><option>3D Wall Panels</option><option>UV Marble Sheets</option><option>Fluted Panels</option><option>PVC Panels</option><option>Flooring</option><option>Artificial Grass</option><option>Custom Design</option><option>Not Sure</option></select></Field>
          <Field label="Approximate wall area (optional)"><input type="text" value={form.wall} onChange={u('wall')} placeholder="e.g. 10ft x 8ft" /></Field>
          <Field label="Preferred contact method"><select value={form.contact} onChange={u('contact')}><option value="">Select</option><option>Phone Call</option><option>WhatsApp</option><option>Email</option></select></Field>
          <Field label="Project description"><textarea rows={4} value={form.message} onChange={u('message')} placeholder="Tell us about your project..." /></Field>
          <button type="submit" className="btn btn--primary btn--full">Submit Quote Request</button>
          <p className="form__note">
            Or reach us directly on <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </p>
        </form></div>
      </div></section>
    </main>
  );
}
