import { Link } from 'react-router-dom';
import { getPhoneLink, getWhatsAppLink } from '../../data/business';
import { PhoneIcon, QuoteIcon, WhatsAppIcon } from '../Icons/Icons';
import './FloatingActions.css';

/** Contact bar along the bottom edge on phones and tablets. The computer
    layout has the same links in its fixed header. */
export default function FloatingActions() {
  return (
    <div className="floating-actions">
      <a href={getPhoneLink()} aria-label="Call CreateYouWallpapers"><PhoneIcon size={21} /><span>Call</span></a>
      <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="floating-actions__whatsapp" aria-label="Chat on WhatsApp"><WhatsAppIcon size={23} /><span>WhatsApp</span></a>
      <Link to="/get-quote" className="floating-actions__quote"><QuoteIcon size={21} /><span>Get Quote</span></Link>
    </div>
  );
}
