import { Link } from 'react-router-dom';
import './Trending.css';

/** Three featured designs. Each item links to a page (`to`) or runs `onSelect`. */
export default function Trending({ title, subtitle, items, onSelect, cta = 'Explore Designs' }) {
  return (
    <section className="section section--tint">
      <div className="container">
        <div className="section-header">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className="trending">
          {items.map((item) => (
            <article key={item.title} className="picture trending__item">
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="trending__body">
                {item.tag && <p className="trending__tag">{item.tag}</p>}
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
                <p className="picture__meta">{item.spec}</p>
                {item.to
                  ? <Link to={item.to} className="text-link">{cta}</Link>
                  : <button type="button" className="text-link" onClick={() => onSelect(item)}>{cta}</button>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
