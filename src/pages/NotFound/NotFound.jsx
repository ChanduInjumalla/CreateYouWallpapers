import { Link } from 'react-router-dom';
import { useSEO } from '../../utils/seo';

export default function NotFound() {
  useSEO({ title: 'Page Not Found | CreateYouWallpapers', noindex: true });
  return (
    <main className="status">
      <div className="container">
        <h1>Page Not Found</h1>
        <p>The page you're looking for doesn't exist or has been moved.</p>
        <div className="btn-row">
          <Link to="/" className="btn btn--primary">Go Home</Link>
          <Link to="/wallpapers" className="btn btn--secondary">Wallpapers</Link>
          <Link to="/wall-panels" className="btn btn--secondary">Wall Panels</Link>
          <Link to="/contact" className="btn btn--secondary">Contact</Link>
        </div>
      </div>
    </main>
  );
}
