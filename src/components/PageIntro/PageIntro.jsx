import './PageIntro.css';

/** Opening section of an inner page: title and text, a photo, and optional lists. */
export default function PageIntro({ title, desc, image, imageAlt, columns, children }) {
  return (
    <section className={`page-intro ${image ? '' : 'page-intro--plain'}`}>
      <div className="container page-intro__top">
        <div className="page-intro__inner">
          <div className="page-intro__text">
            <h1>{title}</h1>
            {desc && <p>{desc}</p>}
            {children}
          </div>
          {image && <div className="page-intro__image"><img src={image} alt={imageAlt || title} /></div>}
        </div>
      </div>
      {columns?.length > 0 && (
        <div className="container page-intro__columns">
          {columns.map((col) => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              <ul className="rule-list">
                {col.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
