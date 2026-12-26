import { Link } from 'react-router-dom';
import './GalleryCard.css';

export default function GalleryCard({ src, alt, to = '/gallery', aspect = '1' }) {
  return (
    <Link to={to} className="gallery-card">
      <span className="gallery-card__image"><img src={src} alt="" loading="lazy" style={{ aspectRatio: aspect === 'auto' ? undefined : aspect }} /></span>
      <span className="gallery-card__caption">{alt}</span>
    </Link>
  );
}
