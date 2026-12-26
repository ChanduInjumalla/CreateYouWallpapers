
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import Field, { FormSuccess } from '../../components/Field/Field';
import { BUSINESS, getPhoneLink, getWhatsAppLink, getEmailLink } from '../../data/business';
import './Contact.css';

export default function Contact() {
  useSEO({ title: 'Contact CreateYouWallpapers | Hyderabad', description: 'Get in touch with CreateYouWallpapers for wallpaper, wall panels, and interior surface solutions in Hyderabad. Call, WhatsApp, or visit us.' });
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); console.log('Contact form:', form); setSubmitted(true); };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Contact' }]} />
      <section className="section section--tint contact-panel"><div className="container contact">
        <div>
          <h1>Contact CreateYouWallpapers</h1>
          <p className="contact__intro">We'd love to hear about your wall project. Reach out through any of the channels below.</p>
          <dl className="contact__list">
            <div><dt>Call us</dt><dd><a href={getPhoneLink()}>{BUSINESS.phone}</a></dd></div>
            <div><dt>WhatsApp</dt><dd><a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">Quick response on WhatsApp</a></dd></div>
            <div><dt>Email</dt><dd><a href={getEmailLink()}>{BUSINESS.email}</a></dd></div>
            <div><dt>Location</dt><dd>{BUSINESS.address.full}</dd></div>
            <div><dt>Hours</dt><dd>{BUSINESS.hours}</dd></div>
          </dl>
        </div>

        <div className="form-panel">
          {submitted ? (
            <FormSuccess title="Message Sent!">
              <p>We'll get back to you as soon as possible.</p>
              <Link to="/wallpapers" className="btn btn--primary">Browse Designs</Link>
            </FormSuccess>
          ) : (
            <>
              <h2>Send an Enquiry</h2>
              <form onSubmit={handleSubmit} className="form">
                <Field label="Your name *">
                  <input type="text" autoComplete="name" required value={form.name} onChange={set('name')} />
                </Field>
                <div className="form__row">
                  <Field label="Phone number *">
                    <input type="tel" autoComplete="tel" required minLength={10} value={form.phone} onChange={set('phone')} />
                  </Field>
                  <Field label="Email (optional)">
                    <input type="email" autoComplete="email" value={form.email} onChange={set('email')} />
                  </Field>
                </div>
                <Field label="How can we help?">
                  <textarea rows={4} value={form.message} onChange={set('message')} />
                </Field>
                <button type="submit" className="btn btn--primary btn--full">Send Message</button>
              </form>
            </>
          )}
        </div>
      </div></section>
    </main>
  );
}
