import { Link, useLocation } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import FAQ from '../../components/FAQ/FAQ';
import Trending from '../../components/Trending/Trending';
import CategoryPageTemplate from '../../components/CategoryPageTemplate/CategoryPageTemplate';
import { wallpaperCategories, getWallpaperBySlug } from '../../data/wallpapers';
import { getCategoryDesignData } from '../../data/categoryDesigns';
import { faqs } from '../../data/siteData';

const TRENDING = [
  { title: 'Floral & Botanical Wallpapers', subtitle: 'Timeless botanical and floral patterns', spec: '180+ Designs', tag: 'Bestseller', image: '/gallery/peacock-wallpaper-design-warm.jpeg', to: '/floral-wallpaper' },
  { title: 'Geometric & Architectural Wallpapers', subtitle: 'Bold lines, symmetry & modern statements', spec: '150+ Designs', tag: 'Modern Pick', image: '/gallery/geometric-leaf-wallpaper-dark.jpeg', to: '/geometric-wallpaper' },
  { title: 'Marble & Stone Effect Wallpapers', subtitle: 'Opulent natural stone veining for feature walls', spec: '120+ Designs', tag: 'Luxury Trend', image: '/gallery/marble-fluted-hallway-design.jpeg', to: '/marble-effect-wallpaper' },
];

export function WallpapersHub() {
  useSEO({
    title: 'Wallpaper Designs for Homes | CreateYouWallpapers Hyderabad',
    description: 'Explore our complete wallpaper collection: floral, geometric, marble, tropical, 3D, metallic, and more. Professional installation in Hyderabad.',
  });

  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Wallpapers' }]} />

      <PageIntro
        title="Wallpaper Designs for Homes and Interiors"
        desc="Explore our curated wallpaper collections, each designed to transform the character of a room with pattern, colour, and texture."
        image="/gallery/wallpaper-shop-rolls-collection.jpeg"
        imageAlt="Wallpaper Designs Collection"
        columns={[
          {
            title: 'Design Varieties',
            items: ['Floral & Botanical Patterns', 'Modern Geometric Motifs', 'Rich Marble & Stone Effects', 'Tactile 3D Dimensional Rolls'],
          },
          {
            title: 'Specialty Finishes',
            items: ['Metallic Gold & Silver Accents', 'Textured Grasscloth Materials', 'Vibrant Tropical Murals', 'Bespoke Custom Print Rolls'],
          },
        ]}
      />

      <Trending
        title="Top Trending Wallpaper Styles"
        subtitle="Most requested wallpaper collections chosen by Hyderabad homeowners"
        items={TRENDING}
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Explore Wallpaper Categories</h2>
          </div>
          <div className="grid grid--lead">
            {wallpaperCategories.map((w) => (
              <CategoryCard key={w.id} {...w} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section--tint">
        <div className="container split">
          <h2>Why Wallpaper?</h2>
          <div className="split__body">
            <p>Wallpaper adds visual depth, pattern, and personality to walls in a way paint alone cannot. From subtle textures to bold statements, wallpaper transforms spaces with minimal disruption and maximum impact.</p>
            <p>Our collection spans 11 distinct styles (floral, geometric, marble effect, tropical, wood effect, metallic, abstract, 3D, grasscloth, natural, and custom), ensuring a perfect match for every room and design vision.</p>
            <div className="btn-row">
              <Link to="/get-quote" className="btn btn--primary">Request a Quote</Link>
              <Link to="/wallpaper-installation" className="btn btn--secondary">Installation Service</Link>
            </div>
          </div>
        </div>
      </section>
      <FAQ items={faqs.slice(0, 4)} title="Wallpaper Questions" tint={false} />
    </main>
  );
}

/* ── Category Page ── */
export function WallpaperCategory() {
  const location = useLocation();
  const slug = location.pathname.replace('/', '');
  const wp = getWallpaperBySlug(slug);

  if (!wp) {
    return (
      <main className="status">
        <div className="container">
          <h1>Wallpaper Not Found</h1>
          <p>Sorry, this wallpaper category does not exist.</p>
          <div className="btn-row"><Link to="/wallpapers" className="btn btn--primary">View All Wallpapers</Link></div>
        </div>
      </main>
    );
  }

  const catData = getCategoryDesignData(slug);
  const mergedData = {
    ...catData,
    categoryName: wp.name,
    h1: wp.h1 || catData.h1,
    seoTitle: wp.seoTitle || catData.seoTitle,
    metaDescription: wp.metaDescription || catData.metaDescription,
    shortIntro: catData.shortIntro || wp.description,
    largeVisual: catData.largeVisual || wp.image,
  };

  const related = wallpaperCategories
    .filter(w => wp.relatedCategories?.includes(w.id))
    .slice(0, 3)
    .map(w => ({
      name: w.name,
      url: w.url,
      image: w.image,
      slug: w.slug
    }));

  return (
    <CategoryPageTemplate
      categoryData={mergedData}
      breadcrumbItems={[
        { label: 'Home', url: '/' },
        { label: 'Wallpapers', url: '/wallpapers' },
        { label: wp.name }
      ]}
      relatedCategories={related}
    />
  );
}
