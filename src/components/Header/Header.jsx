import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { wallpaperCategories } from '../../data/wallpapers';
import { wallPanelCategories } from '../../data/wallPanels';
import { megaMenuData, rooms, services } from '../../data/siteData';
import { getPhoneLink, getWhatsAppLink } from '../../data/business';
import { ChevronIcon, CloseIcon, PhoneIcon, WhatsAppIcon } from '../Icons/Icons';
import './Header.css';

const CALCULATORS = [
  { name: 'Home Interior Wall Calculator', url: '/price-calculator?type=room' },
  { name: 'Wallpaper Price Calculator', url: '/price-calculator?type=wallpaper' },
  { name: 'Wall Panel Price Calculator', url: '/price-calculator?type=panel' },
];

const OFFERINGS = [
  { name: 'Designer Wallpapers', text: 'Textures, bespoke murals & metallics', url: '/wallpapers', image: '/gallery/golden-metallic-wallpaper-rolls.jpeg' },
  { name: '3D & Fluted Panels', text: 'Acoustic louvers & charcoal panels', url: '/wall-panels', image: '/gallery/wpc-fluted-panels-color-range.jpeg' },
  { name: 'UV Marble & PU Stone', text: 'Seamless marble & stone veneers', url: '/uv-marble-sheets', image: '/gallery/luxury-marble-fluted-panel-living-room.jpeg' },
  { name: 'Full Room Makeovers', text: 'Turnkey TV walls, foyers & lounges', url: '/rooms', image: '/gallery/marble-fluted-panel-tv-wall.jpeg' },
];

const OFFERING_COLUMNS = [
  {
    title: 'Wallpapers',
    links: [
      { name: 'Know Your Wallpapers', url: '/wallpapers' },
      { name: 'Wallpaper Price Calculator', url: '/price-calculator?type=wallpaper' },
      { name: 'Floral & Botanical', url: '/floral-wallpaper' },
      { name: 'Geometric & Modern', url: '/geometric-wallpaper' },
      { name: 'Marble Effect', url: '/marble-effect-wallpaper' },
      { name: '3D Optical Murals', url: '/3d-wallpaper' },
      { name: 'Bespoke Custom Murals', url: '/custom-wallpaper' },
      { name: 'Metallic & Gold Leaf', url: '/metallic-wallpaper' },
    ],
  },
  {
    title: 'Wall Panels',
    links: [
      { name: 'Know Your Wall Panels', url: '/wall-panels' },
      { name: 'Wall Panel Price Calculator', url: '/price-calculator?type=panel' },
      { name: 'Fluted & Louver Panels', url: '/fluted-panels' },
      { name: 'Charcoal Wall Panels', url: '/charcoal-panels' },
      { name: 'PVC Architectural Sheets', url: '/pvc-panels' },
      { name: 'PU Lightweight Stone', url: '/pu-stone' },
      { name: 'UV High-Gloss Marble', url: '/uv-marble-sheets' },
      { name: 'Wooden & WPC Louvers', url: '/wooden-flooring' },
    ],
  },
];

const MAIN_MENUS = {
  wallpapers: {
    columns: [
      { title: 'Wallpaper Styles', links: wallpaperCategories, wide: true },
      {
        title: 'Popular Rooms',
        links: rooms.filter((r) => ['living-room', 'bedroom', 'kids-room', 'tv-wall', 'dining-room'].includes(r.id)),
      },
    ],
    feature: {
      title: 'Custom Wallpaper',
      text: 'Design your own wallpaper with any high-res image, mural, or texture.',
      link: 'Explore Custom',
      url: '/custom-wallpaper',
    },
  },
  panels: {
    columns: [
      { title: 'Wall Panels', links: wallPanelCategories.slice(0, 6) },
      { title: 'Surfaces & Flooring', links: wallPanelCategories.slice(6) },
    ],
    feature: {
      title: 'Installation Service',
      text: 'Professional panel installation and precision laser leveling by our master craftsmen.',
      link: 'Learn More',
      url: '/wall-panel-installation',
    },
  },
  services: {
    columns: [
      { title: 'Core Services', links: megaMenuData.coreServices },
      { title: 'Finishes & Surfaces', links: megaMenuData.finishes },
      { title: 'Other Services', links: megaMenuData.otherServices },
    ],
  },
};

const MOBILE_NAV = [
  { name: 'Home', url: '/' },
  { name: 'About Us', url: '/about' },
  { name: 'Wallpapers', links: [{ name: 'All Wallpapers', url: '/wallpapers' }, ...wallpaperCategories] },
  { name: 'Wall Panels & Surfaces', links: [{ name: 'All Wall Panels', url: '/wall-panels' }, ...wallPanelCategories] },
  { name: 'Design by Room', links: [{ name: 'All Room Designs', url: '/rooms' }, ...rooms] },
  { name: 'Services & Installation', links: services },
  { name: 'Price Calculators', links: CALCULATORS },
  { name: 'How It Works', url: '/how-it-works' },
  {
    name: 'Gallery & Projects',
    links: [
      { name: 'Design Gallery', url: '/gallery' },
      { name: 'Completed Projects', url: '/projects' },
      { name: 'Before & After Transformations', url: '/before-after' },
      { name: 'Inspiration & Ideas', url: '/inspiration' },
      { name: 'Frequently Asked Questions', url: '/faq' },
    ],
  },
  {
    name: 'Partner With Us',
    links: [
      { name: 'Own a Franchise', url: '/franchise' },
      { name: 'Become a Design / Contractor Partner', url: '/partner' },
    ],
  },
  { name: 'Contact Us', url: '/contact' },
];

function Brand() {
  return (
    <>
      <img src="/images/logo/mz-logo.png" alt="" width="62" height="40" />
      <span className="brand__name">CreateYou <span>Wallpapers</span></span>
    </>
  );
}

function LinkColumn({ title, links, wide }) {
  return (
    <div className={`menu__column ${wide ? 'menu__column--wide' : ''}`}>
      <p className="menu__heading">{title}</p>
      <ul>
        {links.map((l) => <li key={l.name}><Link to={l.url}>{l.name}</Link></li>)}
      </ul>
    </div>
  );
}

export default function Header() {
  const { pathname, search } = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const headerRef = useRef(null);

  const here = pathname + search;
  const [lastPath, setLastPath] = useState(here);
  if (lastPath !== here) {
    setLastPath(here);
    setOpenMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpenMenu(null);
      setMobileOpen(false);
    };
    const onPointer = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpenMenu(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, []);

  const inGroup = (links) => links.some((l) => l.url === pathname);
  const active = {
    wallpapers: pathname === '/wallpapers' || inGroup(wallpaperCategories),
    panels: pathname === '/wall-panels' || inGroup(wallPanelCategories),
    services: inGroup(services),
  };

  const hover = (id) => ({
    onMouseEnter: () => setOpenMenu(id),
    onMouseLeave: () => setOpenMenu(null),
    onBlur: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null); },
  });
  const toggle = (id) => setOpenMenu((prev) => (prev === id ? null : id));

  const navLink = (url, name) => (
    <li>
      <Link to={url} className={`nav__link ${pathname === url ? 'is-active' : ''}`} aria-current={pathname === url ? 'page' : undefined}>{name}</Link>
    </li>
  );

  const navMenu = (id, name, url) => {
    const { columns, feature } = MAIN_MENUS[id];
    const isOpen = openMenu === id;
    return (
      <li className="nav__item" {...hover(id)}>
        {url && <Link to={url} className={`nav__link ${active[id] ? 'is-active' : ''}`}>{name}</Link>}
        <button
          type="button"
          className={url ? 'nav__toggle' : `nav__link nav__link--button ${active[id] ? 'is-active' : ''}`}
          onClick={() => toggle(id)}
          aria-expanded={isOpen}
          aria-label={url ? `${name} menu` : undefined}
        >
          {!url && name}
          <ChevronIcon size={13} />
        </button>
        {isOpen && (
          <div className={`menu menu--${id}`}>
            {columns.map((c) => <LinkColumn key={c.title} {...c} />)}
            {feature && (
              <div className="menu__feature">
                <p className="menu__heading">{feature.title}</p>
                <p>{feature.text}</p>
                <Link to={feature.url} className="btn btn--primary btn--sm">{feature.link}</Link>
              </div>
            )}
          </div>
        )}
      </li>
    );
  };

  return (
    <header ref={headerRef} className="header">
      <div className="topbar">
        <div className="container topbar__inner">
          <ul className="topbar__links">
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li className="topbar__item" {...hover('offerings')}>
              <button type="button" onClick={() => toggle('offerings')} aria-expanded={openMenu === 'offerings'}>
                Offerings <ChevronIcon size={12} />
              </button>
              {openMenu === 'offerings' && (
                <div className="menu menu--offerings">
                  <div className="menu__column">
                    <p className="menu__heading">Explore Offerings</p>
                    <ul className="menu__cards">
                      {OFFERINGS.map((o) => (
                        <li key={o.name}>
                          <Link to={o.url}>
                            <img src={o.image} alt="" />
                            <span><strong>{o.name}</strong>{o.text}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {OFFERING_COLUMNS.map((c) => <LinkColumn key={c.title} {...c} />)}
                </div>
              )}
            </li>
            <li className="topbar__item" {...hover('calculators')}>
              <button type="button" onClick={() => toggle('calculators')} aria-expanded={openMenu === 'calculators'}>
                Price Calculators <ChevronIcon size={12} />
              </button>
              {openMenu === 'calculators' && (
                <div className="menu menu--calculators">
                  <ul>{CALCULATORS.map((c) => <li key={c.name}><Link to={c.url}>{c.name}</Link></li>)}</ul>
                </div>
              )}
            </li>
            <li><Link to="/how-it-works">The Wall Journey</Link></li>
            <li><Link to="/franchise">Own a Franchise</Link></li>
            <li><Link to="/partner">Become a Partner</Link></li>
          </ul>
          <Link to="/get-quote" className="topbar__consult">Consult Online Now</Link>
        </div>
      </div>

      <div className="mainbar">
        <div className="container mainbar__inner">
          <Link to="/" className="brand" aria-label="CreateYouWallpapers home"><Brand /></Link>

          <nav className="nav" aria-label="Main navigation">
            <ul>
              {navLink('/', 'Home')}
              {navLink('/about', 'About')}
              {navMenu('wallpapers', 'Wallpapers', '/wallpapers')}
              {navMenu('panels', 'Wall Panels', '/wall-panels')}
              {navMenu('services', 'Services')}
              {navLink('/gallery', 'Gallery')}
              {navLink('/contact', 'Contact')}
            </ul>
          </nav>

          <div className="mainbar__actions">
            <a href={getPhoneLink()} className="mainbar__icon" aria-label="Call us"><PhoneIcon /></a>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="mainbar__icon" aria-label="Chat on WhatsApp"><WhatsAppIcon /></a>
            <Link to="/get-quote" className="btn btn--primary btn--sm">Get Quote</Link>
          </div>

          <button
            type="button"
            className="mainbar__toggle"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon size={26} /> : <span className="mainbar__bars" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="drawer">
          <nav aria-label="Mobile navigation">
            {MOBILE_NAV.map((item) => item.url ? (
              <Link key={item.name} to={item.url} className="drawer__link">{item.name}</Link>
            ) : (
              <div key={item.name}>
                <button
                  type="button"
                  className="drawer__link"
                  onClick={() => setMobileGroup((g) => (g === item.name ? null : item.name))}
                  aria-expanded={mobileGroup === item.name}
                >
                  {item.name} <ChevronIcon size={16} />
                </button>
                {mobileGroup === item.name && (
                  <ul className="drawer__sub">
                    {item.links.map((l) => <li key={l.name}><Link to={l.url}>{l.name}</Link></li>)}
                  </ul>
                )}
              </div>
            ))}
          </nav>
          <div className="drawer__actions">
            <Link to="/get-quote" className="btn btn--primary btn--full">Consult Online Now</Link>
            <a href={getPhoneLink()} className="btn btn--secondary"><PhoneIcon size={18} /> Call</a>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn btn--secondary"><WhatsAppIcon size={18} /> WhatsApp</a>
          </div>
          <dl className="drawer__info">
            <div><dt>Experience Studio</dt><dd>Banjara Hills &amp; Jubilee Hills, Hyderabad</dd></div>
            <div><dt>Consultation Hours</dt><dd>Mon to Sat, 9:30 AM to 8:00 PM</dd></div>
          </dl>
        </div>
      )}
    </header>
  );
}
