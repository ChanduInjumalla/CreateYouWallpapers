import { processSteps } from '../../data/siteData';
import './ProcessSection.css';

export default function ProcessSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>Our Process</h2>
          <p>From consultation to installation: a simple, transparent journey.</p>
        </div>
        <ol className="process">
          {processSteps.map((s) => (
            <li key={s.step}>
              <span className="process__number">{s.step}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
