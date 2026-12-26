import { Link, useLocation } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import Trending from '../../components/Trending/Trending';
import CategoryPageTemplate from '../../components/CategoryPageTemplate/CategoryPageTemplate';
import { wallPanelCategories, getWallPanelBySlug } from '../../data/wallPanels';
import { getCategoryDesignData } from '../../data/categoryDesigns';
import { faqs } from '../../data/siteData';
import FAQ from '../../components/FAQ/FAQ';

const TRENDING = [
  { title: 'Ribbed Fluted Wall Panels', subtitle: 'Vertical slat louvers for TV units & bedrooms', spec: '120+ Variations', tag: 'Bestseller', image: '/gallery/wpc-fluted-panels-color-range.jpeg', to: '/fluted-panels' },
  { title: 'UV Marble Sheets', subtitle: 'Mirror-polish stone slabs without structural load', spec: '80+ Finishes', tag: 'High Gloss', image: '/gallery/luxury-marble-fluted-panel-living-room.jpeg', to: '/uv-marble-sheets' },
  { title: 'PVC Panels & Moulding', subtitle: 'Damp-proof cladding & classic wall frames', spec: '90+ Designs', tag: 'Waterproof', image: '/gallery/3d-diamond-panel-installation.jpeg', to: '/pvc-panels' },
];

export function WallPanelsHub() {
  useSEO({
    title: 'Wall Panels and Surface Solutions | CreateYouWallpapers Hyderabad',
    description: 'Explore UV marble sheets, fluted panels, charcoal panels, PVC panels, mosaic tiles, and more. Professional installation in Hyderabad.',
  });
  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Wall Panels' }]} />

      <PageIntro
        title="Wall Panels and Surface Solutions"
        desc="Engineered wall panels, decorative surfaces, and flooring solutions that add depth, texture, and architectural character to any space."
        image="/gallery/luxury-marble-fluted-panel-living-room.jpeg"
        imageAlt="Wall Panels Collection"
        columns={[
          {
            title: 'Available Materials',
            items: ['UV Marble Sheets', 'Ribbed Fluted Panels', 'Dark Charcoal Panels', 'Waterproof PVC Panels'],
          },
          {
            title: 'Architectural Surfaces',
            items: ['3D Polyurethane Stone', 'Acoustic PU Leather', 'Reflective Mosaic Tiles', 'WPC & Wooden Flooring'],
          },
        ]}
      />

      <Trending
        title="Top Trending Wall Panel Profiles"
        subtitle="Architect-preferred wall louvers and stone surfaces trending in Hyderabad"
        items={TRENDING}
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Explore Panel Categories</h2>
          </div>
          <div className="grid grid--lead">
            {wallPanelCategories.map((p) => (
              <CategoryCard key={p.id} {...p} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section--tint">
        <div className="container split">
          <h2>Why Wall Panels?</h2>
          <div className="split__body">
            <p>Wall panels offer a dimensional, textured alternative to flat painted surfaces. From high-gloss UV marble sheets to ribbed fluted panels, our collection transforms ordinary walls into architectural features, with faster installation and easier maintenance than traditional materials.</p>
            <div className="btn-row">
              <Link to="/get-quote" className="btn btn--primary">Request a Quote</Link>
              <Link to="/wall-panel-installation" className="btn btn--secondary">Installation Service</Link>
            </div>
          </div>
        </div>
      </section>
      <FAQ items={faqs.slice(1, 5)} title="Wall Panel Questions" tint={false} />
    </main>
  );
}

export function WallPanelCategory() {
  const location = useLocation();
  const slug = location.pathname.replace('/', '');
  const panel = getWallPanelBySlug(slug);

  if (!panel) {
    return (
      <main className="status">
        <div className="container">
          <h1>Panel Not Found</h1>
          <p>Sorry, this wall panel category does not exist.</p>
          <div className="btn-row"><Link to="/wall-panels" className="btn btn--primary">View All Panels</Link></div>
        </div>
      </main>
    );
  }

  const catData = getCategoryDesignData(slug);
  const mergedData = {
    ...catData,
    categoryName: panel.name,
    h1: panel.h1 || catData.h1,
    seoTitle: panel.seoTitle || catData.seoTitle,
    metaDescription: panel.metaDescription || catData.metaDescription,
    shortIntro: catData.shortIntro || panel.description,
    largeVisual: catData.largeVisual || panel.image,
  };

  const related = wallPanelCategories
    .filter(p => panel.relatedPanels?.includes(p.id))
    .slice(0, 3)
    .map(p => ({
      name: p.name,
      url: p.url,
      image: p.image,
      slug: p.slug
    }));

  return (
    <CategoryPageTemplate
      categoryData={mergedData}
      breadcrumbItems={[
        { label: 'Home', url: '/' },
        { label: 'Wall Panels', url: '/wall-panels' },
        { label: panel.name }
      ]}
      relatedCategories={related}
    />
  );
}
