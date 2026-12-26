import { Link } from 'react-router-dom';
import { BUSINESS, getPhoneLink, getWhatsAppLink, getEmailLink } from '../../data/business';
import { wallpaperCategories } from '../../data/wallpapers';
import { wallPanelCategories } from '../../data/wallPanels';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

const COLUMNS = [
  { title: 'Wallpapers', links: [...wallpaperCategories.slice(0, 6), { name: 'View All', url: '/wallpapers' }] },
  { title: 'Wall Panels', links: [...wallPanelCategories.slice(0, 6), { name: 'View All', url: '/wall-panels' }] },
  {
    title: 'Quick Links',
    links: [
      { name: 'About Us', url: '/about' },
      { name: 'Gallery', url: '/gallery' },
      { name: 'Projects', url: '/projects' },
      { name: 'FAQ', url: '/faq' },
      { name: 'Contact', url: '/contact' },
      { name: 'Get Quote', url: '/get-quote' },
    ],
  },
];

const SOCIAL = [
  { name: 'Instagram', url: BUSINESS.social.instagram },
  { name: 'Facebook', url: BUSINESS.social.facebook },
  { name: 'YouTube', url: BUSINESS.social.youtube },
].filter((s) => s.url !== '#');

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" aria-label="CreateYouWallpapers home">
              <img src="/images/logo/mz-logo.png" alt="" width="93" height="60" loading="lazy" />
              <span>CreateYou Wallpapers</span>
            </Link>
            <p>Premium wallpaper, wall panel, and interior surface solutions for homes and commercial spaces in Hyderabad.</p>
            {SOCIAL.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="footer__social">{s.name}</a>
            ))}
          </div>

          {COLUMNS.map((c) => (
            <div key={c.title} className={c.title === 'Quick Links' ? 'footer__quick' : undefined}>
              <h2>{c.title}</h2>
              <ul>{c.links.map((l) => <li key={l.name}><Link to={l.url}>{l.name}</Link></li>)}</ul>
            </div>
          ))}

          <div className="footer__contact">
            <h2>Contact</h2>
            <ul>
              <li><a href={getPhoneLink()}>{BUSINESS.phone}</a></li>
              <li><a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">WhatsApp Us</a></li>
              <li><a href={getEmailLink()}>{BUSINESS.email}</a></li>
              <li>{BUSINESS.address.full}</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {CURRENT_YEAR} {BUSINESS.name}. All rights reserved.</p>
          <ul>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
            <li><Link to="/refund-cancellation">Refund Policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
