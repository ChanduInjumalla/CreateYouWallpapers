import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSEO } from '../../utils/seo';
import Breadcrumbs from '../../components/Breadcrumbs/Breadcrumbs';
import Field from '../../components/Field/Field';
import PageIntro from '../../components/PageIntro/PageIntro';
import { getWhatsAppLink } from '../../data/business';
import './PriceCalculator.css';

const TABS = [
  { id: 'wallpaper', label: 'Wallpaper Cost Calculator' },
  { id: 'panel', label: 'Wall Panel Cost Calculator' },
  { id: 'room', label: 'Full Room Budget Estimator' },
];

const ASSURANCES = [
  { title: 'Laser Measurement', text: 'Millimeter-accurate wall measurement at your doorstep' },
  { title: 'Free 3D Mockup', text: 'Preview wallpaper/panels on your actual room photo' },
  { title: '1-Day Installation', text: 'Zero dust, zero mess execution by in-house carpenters' },
  { title: '10-Year Warranty', text: 'Anti-termite, moisture-proof and fade-resistant guarantee' },
];

function Dimensions({ width, height, setWidth, setHeight }) {
  const onChange = (set) => (e) => set(Math.max(1, Number(e.target.value)));
  return (
    <fieldset className="calc__group">
      <legend>1. Enter wall dimensions</legend>
      <div className="form__row">
        <Field label="Wall width (feet)">
          <input type="number" inputMode="decimal" min="3" max="60" value={width} onChange={onChange(setWidth)} />
        </Field>
        <Field label="Wall height (feet)">
          <input type="number" inputMode="decimal" min="3" max="30" value={height} onChange={onChange(setHeight)} />
        </Field>
      </div>
    </fieldset>
  );
}

function Options({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="calc__group">
      <legend>{legend}</legend>
      {options.map((o) => (
        <label key={o.id} className="calc__option">
          <input type="radio" name={name} checked={value === o.id} onChange={() => onChange(o.id)} />
          <span className="calc__option-name">{o.name}</span>
          {o.side && <span className="calc__option-side">{o.side}</span>}
          {o.desc && <span className="calc__option-desc">{o.desc}</span>}
        </label>
      ))}
    </fieldset>
  );
}

function RateOptions({ rates, ...rest }) {
  const options = Object.entries(rates).map(([id, r]) => ({ id, name: r.name, side: `₹${r.rate}/sq.ft`, desc: r.desc }));
  return <Options options={options} {...rest} />;
}

function Summary({ label, price, approx, note, rows, message, cta, alt }) {
  return (
    <aside className="calc__summary">
      <p>{label}</p>
      <p className="calc__price" aria-live="polite">{price}{approx && <small>approx.</small>}</p>
      <p>{note}</p>
      <dl>
        {rows.filter(Boolean).map(([term, detail]) => (
          <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>
        ))}
      </dl>
      <a href={getWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn--white btn--full">{cta}</a>
      <Link to="/get-quote" className="calc__alt">{alt}</Link>
    </aside>
  );
}

export default function PriceCalculator() {
  useSEO({
    title: 'Wallpaper & Wall Panel Price Calculator Hyderabad | CreateYouWallpapers',
    description: 'Calculate instant costs for wallpapers, 3D wall panels, UV marble sheets, and fluted louvers. Get transparent pricing with installation in Hyderabad.',
  });

  const [params, setParams] = useSearchParams();
  const activeTab = TABS.some((t) => t.id === params.get('type')) ? params.get('type') : 'wallpaper';
  const setActiveTab = (type) => setParams({ type }, { replace: true, preventScrollReset: true });

  // Wallpaper Calculator State
  const [wpWidth, setWpWidth] = useState(12);
  const [wpHeight, setWpHeight] = useState(10);
  const [wpSubstrate, setWpSubstrate] = useState('vinyl');

  // Panel Calculator State
  const [panelWidth, setPanelWidth] = useState(10);
  const [panelHeight, setPanelHeight] = useState(9);
  const [panelType, setPanelType] = useState('fluted');

  // Room Estimator State
  const [roomType, setRoomType] = useState('living');
  const [budgetTier, setBudgetTier] = useState('premium');

  // Substrate pricing per sq.ft (includes substrate + installation)
  const substrateRates = {
    vinyl: { name: 'Commercial Washable Vinyl', rate: 45, rollSize: 57, desc: 'Waterproof, wipe-clean, ideal for high traffic areas' },
    nonwoven: { name: 'Textured Non-Woven Canvas', rate: 75, rollSize: 57, desc: 'Breathable, seamless fabric look, moisture resistant' },
    customMural: { name: 'Seamless Custom Sized Mural', rate: 110, rollSize: null, desc: 'High-res seamless print scaled to your exact wall proportions' },
    metallic: { name: 'Luxury Gold Foil & Metallic Leaf', rate: 135, rollSize: 57, desc: 'Reflective gold, copper, and champagne inlays with 3D embossing' },
  };

  // Panel pricing per sq.ft (includes panel + fitting accessories + labor)
  const panelRates = {
    fluted: { name: 'WPC Fluted Louver Panels', rate: 145, desc: 'Waterproof, termite-proof vertical grooves with hidden clips' },
    uvMarble: { name: 'UV Marble High Gloss Sheets (8x4 ft)', rate: 185, desc: 'Mirror finish seamless faux Italian marble with T-profiles' },
    charcoal: { name: 'Charcoal Acoustic Louvers', rate: 220, desc: 'Sound-dampening luxury charcoal polymer slats with LED channels' },
    puStone: { name: 'PU Stone Cladding Slabs', rate: 260, desc: 'Ultra-lightweight featherweight realistic rock & slate textures' },
  };

  // Calculations
  const wpArea = Math.max(1, wpWidth * wpHeight);
  const wpRateObj = substrateRates[wpSubstrate];
  const wpTotalCost = Math.round(wpArea * wpRateObj.rate);
  const wpRolls = wpRateObj.rollSize ? Math.ceil((wpArea * 1.12) / wpRateObj.rollSize) : null; // 12% wastage

  const panelArea = Math.max(1, panelWidth * panelHeight);
  const panelRateObj = panelRates[panelType];
  const panelTotalCost = Math.round(panelArea * panelRateObj.rate);

  // Room estimate data
  const roomEstimates = {
    living: {
      title: 'Living Room Accent / TV Feature Wall',
      size: '14 x 10 ft (140 sq.ft)',
      value: { min: 6500, max: 9500, spec: 'Designer Washable Wallpaper + Border Trims' },
      premium: { min: 18000, max: 26000, spec: 'Custom Silk Mural + 2 Sides WPC Fluted Louvers' },
      luxury: { min: 32000, max: 48000, spec: 'Bookmatched UV Marble Center + Charcoal Louvers + Warm COB LEDs' },
    },
    bedroom: {
      title: 'Master Bedroom Bedback Feature Wall',
      size: '12 x 10 ft (120 sq.ft)',
      value: { min: 5500, max: 8000, spec: 'Textured Floral or Geometric Non-Woven Wallpaper' },
      premium: { min: 15000, max: 22000, spec: 'Customized Panorama Landscape Mural + Acoustic Soft Louvers' },
      luxury: { min: 28000, max: 42000, spec: 'PU Leather Accent Slabs + Fluted Wood Louver Framing' },
    },
    foyer: {
      title: 'Entrance Foyer & Staircase Wall',
      size: '10 x 9 ft (90 sq.ft)',
      value: { min: 4200, max: 6200, spec: 'Heavy Texture Linen Wallpaper' },
      premium: { min: 12000, max: 17000, spec: 'Full-Height Fluted Panels with Brass Profile Inlays' },
      luxury: { min: 22000, max: 32000, spec: 'PU Featherweight Stone Cladding + Backlit Downlights' },
    },
  };

  const currentRoomEstimate = roomEstimates[roomType][budgetTier];

  return (
    <main>
      <Breadcrumbs items={[{ label: 'Home', url: '/' }, { label: 'Price Calculator' }]} />

      <PageIntro
        title="Interior Wall Price Calculator"
        desc="Calculate estimated material and installation costs for wallpapers, fluted louvers, and UV marble sheets across Hyderabad with transparent per-sq.ft pricing."
      />

      <section className="container calc">
        <div className="calc__tabs" role="group" aria-label="Calculator type">
          {TABS.map((t) => (
            <button key={t.id} type="button" aria-pressed={activeTab === t.id} onClick={() => setActiveTab(t.id)}>{t.label}</button>
          ))}
        </div>

        {activeTab === 'wallpaper' && (
          <div className="calc__grid">
            <div>
              <Dimensions width={wpWidth} height={wpHeight} setWidth={setWpWidth} setHeight={setWpHeight} />
              <RateOptions legend="2. Choose material substrate" name="wpSubstrate" rates={substrateRates} value={wpSubstrate} onChange={setWpSubstrate} />
            </div>
            <Summary
              label="Estimated investment"
              price={`₹${wpTotalCost.toLocaleString('en-IN')}`}
              approx
              note="Includes material, professional Hyderabad laser installation and surface primer."
              rows={[
                ['Total wall area', `${wpArea} sq.ft`],
                wpRolls && ['Standard rolls needed', `${wpRolls} rolls (57 sq.ft/roll)`],
                ['Selected substrate', wpRateObj.name],
                ['Rate (with fitting)', `₹${wpRateObj.rate} per sq.ft`],
                ['Installation timeline', 'Same day (2 to 4 hours)'],
              ]}
              message={`Hi CreateYouWallpapers, I used your Wallpaper Calculator: Wall size ${wpWidth}x${wpHeight} ft (${wpArea} sq.ft), Substrate: ${wpRateObj.name}. Estimated quote is ₹${wpTotalCost}. Please send official catalog and schedule free laser measurement.`}
              cta="Get Exact Quote on WhatsApp"
              alt="Or book free doorstep catalog visit"
            />
          </div>
        )}

        {activeTab === 'panel' && (
          <div className="calc__grid">
            <div>
              <Dimensions width={panelWidth} height={panelHeight} setWidth={setPanelWidth} setHeight={setPanelHeight} />
              <RateOptions legend="2. Choose panel system" name="panelType" rates={panelRates} value={panelType} onChange={setPanelType} />
            </div>
            <Summary
              label="Estimated investment"
              price={`₹${panelTotalCost.toLocaleString('en-IN')}`}
              approx
              note="Includes panels, aluminum/corner profiles, industrial sealant and carpentry fitting."
              rows={[
                ['Total wall area', `${panelArea} sq.ft`],
                ['Panel system', panelRateObj.name],
                ['Rate (panels + fitting)', `₹${panelRateObj.rate} per sq.ft`],
                ['Warranty', '10-Year Anti-Termite & Moisture'],
                ['Installation', '1-Day Master Handover'],
              ]}
              message={`Hi CreateYouWallpapers, I used your Wall Panel Calculator: Wall size ${panelWidth}x${panelHeight} ft (${panelArea} sq.ft), Panel: ${panelRateObj.name}. Estimated quote is ₹${panelTotalCost}. Please send catalog and sample kit.`}
              cta="Get Exact Quote on WhatsApp"
              alt="Or book laser measurement visit"
            />
          </div>
        )}

        {activeTab === 'room' && (
          <div className="calc__grid">
            <div>
              <Options
                legend="1. Select target room feature"
                name="roomType"
                value={roomType}
                onChange={setRoomType}
                options={[
                  { id: 'living', name: 'Living Room / TV Wall' },
                  { id: 'bedroom', name: 'Master Bedroom Bedback' },
                  { id: 'foyer', name: 'Foyer / Staircase Wall' },
                ]}
              />
              <Options
                legend="2. Choose finish level"
                name="budgetTier"
                value={budgetTier}
                onChange={setBudgetTier}
                options={[
                  { id: 'value', name: 'Value Finish', side: 'Smart Budget', desc: 'Durable vinyl & non-woven wallpapers' },
                  { id: 'premium', name: 'Premium Blend', side: 'Most Popular', desc: 'Mural wallpaper + fluted louver accents' },
                  { id: 'luxury', name: 'Signature Bespoke', side: 'Ultra Luxury', desc: 'UV Marble + Acoustic Slats + Profile LEDs' },
                ]}
              />
            </div>
            <Summary
              label="Estimated room budget"
              price={`₹${currentRoomEstimate.min.toLocaleString('en-IN')} to ₹${currentRoomEstimate.max.toLocaleString('en-IN')}`}
              note={`Full turnkey wall transformation for standard ${roomEstimates[roomType].size}.`}
              rows={[
                ['Room space', roomEstimates[roomType].title],
                ['Recommended spec', currentRoomEstimate.spec],
                ['Scope', 'Material + 3D Mockup + Laser Fitting'],
                ['Warranty', '10 Years Comprehensive'],
              ]}
              message={`Hi CreateYouWallpapers, I used your Room Budget Estimator for ${roomEstimates[roomType].title} (${budgetTier.toUpperCase()} tier, ₹${currentRoomEstimate.min} - ₹${currentRoomEstimate.max}). Please send catalogs and design recommendations.`}
              cta="Discuss My Room on WhatsApp"
              alt="Book Free Doorstep Consultation"
            />
          </div>
        )}
      </section>

      <section className="section section--tint">
        <div className="container columns">
          {ASSURANCES.map((a) => (
            <div key={a.title} className="column">
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
