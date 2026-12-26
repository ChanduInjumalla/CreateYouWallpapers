import { Link } from 'react-router-dom';
import './GalleryCard.css';

export default function GalleryCard({ src, alt, to = '/gallery', aspect = '4/5' }) {
  return (
    <Link to={to} className="gallery-card">
      <img src={src} alt="" loading="lazy" style={{ aspectRatio: aspect }} />
      <span>{alt}</span>
    </Link>
  );
}
