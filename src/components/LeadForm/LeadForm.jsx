import { useState, useEffect } from 'react';
import { getWhatsAppLink } from '../../data/business';
import Field, { FormSuccess } from '../Field/Field';
import { CloseIcon } from '../Icons/Icons';
import './LeadForm.css';

export default function LeadForm({ onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', interest: 'wallpaper' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  // Close on Escape and lock page scroll while open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name';
    if (!form.phone.trim() || form.phone.trim().length < 10) e.phone = 'Please enter a valid 10-digit phone number';
    if (!form.interest) e.interest = 'Please select what you are looking for';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    console.log('Lead form submitted:', form);
    setSubmitted(true);
    try {
      sessionStorage.setItem('cyw_lead_submitted', '1');
      sessionStorage.setItem('cyw_lead_data', JSON.stringify({ ...form, date: new Date().toISOString() }));
    } catch { /* storage is optional */ }
  };

  const whatsappUrl = getWhatsAppLink(
    `Hi CreateYouWallpapers, I want to book a free consultation for ${form.interest || 'wall decor'}. My name is ${form.name || ''}.`
  );

  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true" aria-label="Book a free consultation">
      <div className="modal__card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close consultation form"><CloseIcon size={22} /></button>

        {submitted ? (
          <FormSuccess title="Thank You!">
            <p>We've received your request. Our wall decor design consultant will call you shortly with catalog samples.</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--full">Chat on WhatsApp Now</a>
            <button type="button" className="btn btn--secondary btn--full" onClick={onClose}>Continue Browsing</button>
          </FormSuccess>
        ) : (
          <>
            <h2 className="modal__title">Book Free Consultation</h2>
            <p className="modal__text">Get free site measurements and an expert design catalog at your home.</p>

            <form onSubmit={handleSubmit} noValidate className="form">
              <Field label="Full name *" error={errors.name}>
                <input type="text" autoComplete="name" value={form.name} onChange={set('name')} />
              </Field>
              <Field label="Phone number (10 digits) *" error={errors.phone}>
                <input type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />
              </Field>
              <Field label="What are you looking for?" error={errors.interest}>
                <select value={form.interest} onChange={set('interest')}>
                  <option value="wallpaper">Custom Wallpapers (3D, Floral, Texture)</option>
                  <option value="wall-panels">3D Wall Panels &amp; Fluted Louvers</option>
                  <option value="uv-marble">UV Marble Sheets &amp; Stone Panels</option>
                  <option value="flooring">Wooden Flooring &amp; WPC Louvers</option>
                  <option value="renovation">Complete Wall &amp; Interior Makeover</option>
                  <option value="other">Other Inquiries</option>
                </select>
              </Field>
              <button type="submit" className="btn btn--primary btn--full">Book Free Consultation</button>
              <p className="form__note">Free site visit, 10-year warranty* and an instant callback.</p>
              <p className="form__note">
                Need instant help? <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
