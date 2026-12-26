import { Link, useLocation } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import PageIntro from '../../components/PageIntro/PageIntro';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import Trending from '../../components/Trending/Trending';
import CategoryPageTemplate from '../../components/CategoryPageTemplate/CategoryPageTemplate';
import { rooms, getRoomBySlug } from '../../data/siteData';
import { getCategoryDesignData } from '../../data/categoryDesigns';

const TRENDING = [
  { title: 'Living Room Accent Walls', subtitle: 'Sophisticated stone, floral & geometric statements', spec: 'Curated Designs', tag: 'Most Popular', image: '/gallery/luxury-marble-fluted-panel-living-room.jpeg', to: '/living-room-wallpaper' },
  { title: 'Master Bedroom Headboards', subtitle: 'Calming textures, acoustic leather & wave panels', spec: 'Curated Designs', tag: 'Serene Luxury', image: '/gallery/3d-wave-panel-bedroom-design.jpeg', to: '/bedroom-wallpaper' },
  { title: 'TV Entertainment Walls', subtitle: 'Fluted louvers with backlighting & marble slabs', spec: 'Curated Designs', tag: 'High Demand', image: '/gallery/marble-fluted-panel-tv-wall.jpeg', to: '/tv-wall-designs' },
];

export function RoomsHub() {
  useSEO({ title: 'Room Design Ideas | CreateYouWallpapers Hyderabad', description: 'Wallpaper and wall panel ideas organized by room: living room, bedroom, kids room, dining, TV wall, pooja room, and more.' });
  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Rooms' }]} />

      <PageIntro
        title="Wall Design Ideas for Every Room"
        desc="Find the perfect wallpaper or wall panel treatment for your living room, bedroom, kids room, dining area, TV wall, and more."
        image="/gallery/luxury-marble-fluted-panel-living-room.jpeg"
        imageAlt="Room Wall Designs"
        columns={[
          {
            title: 'Living & Social Spaces',
            items: ['Living Room Accent Walls', 'Statement TV Entertainment Units', 'Dining Area Features', 'Foyer & Hallway Entrances'],
          },
          {
            title: 'Private & Specialty Rooms',
            items: ['Master Bedroom Headboards', 'Creative Kids Room Murals', 'Sacred Pooja Room Backdrops', 'Focused Home Office Walls'],
          },
        ]}
      />

      <Trending
        title="Top Trending Room Makeovers"
        subtitle="Most popular room transformations designed for Hyderabad homes"
        items={TRENDING}
      />

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Select a Room to Transform</h2>
          </div>
          <div className="grid grid--lead grid--lead-two">
            {rooms.map((r) => (
              <CategoryCard key={r.id} {...r} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export function RoomPage() {
  const location = useLocation();
  const slug = location.pathname.replace('/', '');
  const room = getRoomBySlug(slug);

  if (!room) {
    return (
      <main className="status">
        <div className="container">
          <h1>Room Not Found</h1>
          <p>Sorry, this room design category does not exist.</p>
          <div className="btn-row"><Link to="/rooms" className="btn btn--primary">View All Rooms</Link></div>
        </div>
      </main>
    );
  }

  const catData = getCategoryDesignData(slug);
  const mergedData = {
    ...catData,
    categoryName: `${room.name} Wall Designs`,
    h1: room.h1 || `${room.name} Wall Designs`,
    seoTitle: room.seoTitle || catData.seoTitle,
    metaDescription: room.metaDescription || catData.metaDescription,
    shortIntro: catData.shortIntro || room.shortDescription,
    largeVisual: catData.largeVisual || room.image,
  };

  const related = rooms
    .filter(r => r.id !== room.id)
    .slice(0, 3)
    .map(r => ({
      name: r.name,
      url: r.url,
      image: r.image,
      slug: r.slug
    }));

  return (
    <CategoryPageTemplate
      categoryData={mergedData}
      breadcrumbItems={[
        { label: 'Home', url: '/' },
        { label: 'Rooms', url: '/rooms' },
        { label: room.name }
      ]}
      relatedCategories={related}
    />
  );
}
