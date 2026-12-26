import { Link } from 'react-router-dom';
import { ArrowIcon } from '../Icons/Icons';
import './CategoryCard.css';

/** Linked sample card. `arch` crops the photo to a palace-window shape. */
export default function CategoryCard({ name, shortDescription, url, image, arch = false }) {
  return (
    <Link to={url} className={`picture category-card ${arch ? 'category-card--arch' : ''}`}>
      <span className="category-card__image"><img src={image} alt="" loading="lazy" /></span>
      <div className="category-card__label">
        <div>
          <h3>{name}</h3>
          {shortDescription && <p>{shortDescription}</p>}
        </div>
        <span className="category-card__arrow"><ArrowIcon size={18} /></span>
      </div>
    </Link>
  );
}
