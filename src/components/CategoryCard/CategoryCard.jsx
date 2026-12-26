import { Link } from 'react-router-dom';
import './CategoryCard.css';

export default function CategoryCard({ name, shortDescription, url, image }) {
  return (
    <Link to={url} className="picture category-card">
      <span className="category-card__image"><img src={image} alt="" loading="lazy" /></span>
      <h3>{name}</h3>
      {shortDescription && <p>{shortDescription}</p>}
    </Link>
  );
}
