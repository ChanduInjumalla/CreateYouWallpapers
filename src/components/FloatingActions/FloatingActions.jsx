import { getPhoneLink, getWhatsAppLink } from '../../data/business';
import { PhoneIcon, WhatsAppIcon } from '../Icons/Icons';
import './FloatingActions.css';

export default function FloatingActions() {
  return (
    <div className="floating-actions">
      <a href={getPhoneLink()} aria-label="Call CreateYouWallpapers"><PhoneIcon size={22} /></a>
      <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="floating-actions__whatsapp" aria-label="Chat on WhatsApp"><WhatsAppIcon size={26} /></a>
    </div>
  );
}
