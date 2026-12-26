import './CtaBand.css';

export default function CtaBand({ title, text, image = '/images/hero/hero-slide-bedroom.jpg', children }) {
  return (
    <section className="cta-band">
      <div className="cta-band__inner">
        <img src={image} alt="" loading="lazy" />
        <div className="cta-band__body">
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="btn-row">{children}</div>
        </div>
      </div>
    </section>
  );
}
