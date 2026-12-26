import { useState, useEffect } from 'react';
import { getWhatsAppLink } from '../../data/business';
import Field, { FormSuccess } from '../Field/Field';
import { CloseIcon } from '../Icons/Icons';
import '../LeadForm/LeadForm.css';

export default function ConsultationModal({ isOpen, onClose, design, categoryName, modalType = 'consultation' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Hyderabad',
    preferredContact: 'WhatsApp',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setErrors({});
    }
  }, [isOpen, design]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.phone.trim() || formData.phone.trim().length < 10) {
      errs.phone = 'Please enter a valid 10-digit phone number';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Track lead submission
    try {
      sessionStorage.setItem('cyw_enquiry_' + Date.now(), JSON.stringify({
        ...formData,
        design: design?.title,
        category: categoryName,
        type: modalType
      }));
    } catch { /* storage is optional */ }

    setSubmitted(true);
  };

  const whatsappMessage = `Hi CreateYouWallpapers, I am interested in ${modalType === 'quote' ? 'getting a quote' : 'booking a free consultation'} for "${design?.title || categoryName}" (${categoryName}). My name is ${formData.name || ''}.`;

  const isQuote = modalType === 'quote';
  const set = (key) => (e) => setFormData({ ...formData, [key]: e.target.value });

  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true" aria-label={isQuote ? 'Get a custom quote' : 'Book a free consultation'}>
      <div className="modal__card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close"><CloseIcon size={22} /></button>

        {submitted ? (
          <FormSuccess title={`Thank You, ${formData.name}!`}>
            <p>
              We have received your enquiry for <strong>{design?.title || categoryName}</strong>. Our interior wall
              specialist in Hyderabad will contact you shortly on <strong>{formData.phone}</strong>.
            </p>
            <a href={getWhatsAppLink(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--full">Chat on WhatsApp Now</a>
            <button type="button" className="btn btn--secondary btn--full" onClick={onClose}>Close &amp; Keep Browsing</button>
          </FormSuccess>
        ) : (
          <>
            <h2 className="modal__title">{isQuote ? 'Get a Custom Quote' : 'Book Free Consultation'}</h2>
            {design ? (
              <div className="modal__design">
                {design.image && <img src={design.image} alt="" />}
                <p><strong>{design.title}</strong>{(design.spec || categoryName).split(/\s*[•|]\s*/).join(', ')}</p>
              </div>
            ) : <p className="modal__text">{categoryName}</p>}

            <form onSubmit={handleSubmit} noValidate className="form">
              <Field label="Full name *" error={errors.name}>
                <input type="text" autoComplete="name" value={formData.name} onChange={set('name')} />
              </Field>
              <Field label="Phone / WhatsApp number *" error={errors.phone}>
                <input type="tel" autoComplete="tel" value={formData.phone} onChange={set('phone')} />
              </Field>
              <Field label="Email (optional)">
                <input type="email" autoComplete="email" value={formData.email} onChange={set('email')} />
              </Field>
              <div className="form__row">
                <Field label="City / locality">
                  <input type="text" value={formData.city} onChange={set('city')} />
                </Field>
                <Field label="Preferred contact">
                  <select value={formData.preferredContact} onChange={set('preferredContact')}>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Phone Call">Phone Call</option>
                  </select>
                </Field>
              </div>
              <button type="submit" className="btn btn--primary btn--full">{isQuote ? 'Request Instant Quote' : 'Confirm Free Consultation'}</button>
              <p className="form__note">
                <a href={getWhatsAppLink(whatsappMessage)} target="_blank" rel="noopener noreferrer">Connect directly on WhatsApp</a>
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
