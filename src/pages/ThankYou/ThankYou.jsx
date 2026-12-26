import { Link } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import { getWhatsAppLink } from '../../data/business';

export default function ThankYou() {
  useSEO({ title: 'Thank You | CreateYouWallpapers', noindex: true });
  return (
    <main className="status">
      <div className="container">
        <h1>Thank You!</h1>
        <p>We have received your enquiry and will contact you shortly to discuss your project.</p>
        <div className="btn-row">
          <Link to="/wallpapers" className="btn btn--primary">Explore Wallpapers</Link>
          <Link to="/wall-panels" className="btn btn--secondary">View Wall Panels</Link>
          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">WhatsApp Us</a>
        </div>
      </div>
    </main>
  );
}
