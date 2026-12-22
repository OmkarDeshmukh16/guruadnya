import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { SectionHeader } from '../components/SectionHeader.jsx';
import { ArchivalPlate } from '../components/ArchivalPlate.jsx';
import { MealSponsorshipGrid } from '../components/MealSponsorshipGrid.jsx';
import { MediaLightbox, VideoPlate } from '../components/MediaViewer.jsx';
import { CORE_PILLARS, VALUES_CHARTER } from '../data/programContent.js';
import { CURATED_PHOTOS, FIELD_GALLERY, FIELD_VIDEOS } from '../data/mediaAssets.js';

export function HomePage() {
  const { trust } = useTrust();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const stats = trust?.stats || [
    { key: 'operated', label: 'Animals Operated', value: '—' },
    { key: 'treated', label: 'Animals Treated', value: '—' },
    { key: 'meals', label: 'Meals Served', value: '—' },
    { key: 'founded', label: 'Year Established', value: '—' },
  ];
  const initiatives = trust?.initiatives || [];
  const featuredGallery = FIELD_GALLERY.slice(0, 8);
  const featuredVideos = FIELD_VIDEOS.slice(0, 3);

  return (
    <div>
      {/* Heritage Architectural Hero with Framed Sanctuary Photograph */}
      <section className="hero-heritage">
        <div className="wrap">
          <div className="hero-frame">
            <div className="hero-grid">
              <div>
                <span className="eyebrow">
                  Public Charitable Trust · Animal Welfare &amp; Civic Stewardship
                </span>
                <h1>{trust?.tagline || 'Every street animal deserves a way home.'}</h1>
                <p className="lead">
                  {trust?.subtitle ||
                    "Guru Aadnya Charitable Trust, together with DOG'G and HumBha, rescues, treats, nourishes, and rehomes animals in distress."}
                </p>
                <div className="btn-row">
                  <Link className="btn btn-brass" to="/donate">
                    Support the Trust
                  </Link>
                  <Link className="btn btn-light-outline" to="/report">
                    Report an Animal in Need
                  </Link>
                </div>
              </div>

              <aside className="hero-photo-card" aria-label="Sanctuary Photograph">
                <div className="hero-photo-frame">
                  <img
                    src={CURATED_PHOTOS.heroFeature.src}
                    alt={CURATED_PHOTOS.heroFeature.caption}
                  />
                </div>
                <div className="hero-photo-caption">
                  <span>{CURATED_PHOTOS.heroFeature.caption}</span>
                  <strong>Guru Aadnya Sanctuary</strong>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Impact Ledger */}
      <section className="ledger-strip" aria-label="Impact Ledger">
        <div className="wrap">
          <div className="ledger-grid">
            {stats.map((item) => (
              <div className="ledger-cell" key={item.key}>
                <span className="ledger-value">{item.value || '—'}</span>
                <span className="ledger-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* One Family, Three Names */}
      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Institutional Structure"
            title="One Family, Three Names"
            lead="A single charitable charter governing clinical rescue and neighbourhood civic action."
          />

          <div className="mother-charter">
            <span className="eyebrow" style={{ color: '#C8A967' }}>
              Mother Organisation
            </span>
            <h3>Guru Aadnya Charitable Trust</h3>
            <p>
              The parent trust holding governance, veterinary standards, sanctuary stewardship,
              and fiduciary accountability across both active initiatives.
            </p>
          </div>

          <div className="grid-2">
            {(initiatives.length
              ? initiatives
              : [
                  {
                    code: 'DOGG',
                    name: "DOG'G",
                    fullName: 'Door Open for Goodwork, GuruAadnya',
                    summary:
                      'An open door for animals in trouble and citizens wishing to aid them: rescue, treatment, feeding, and rehoming.',
                  },
                  {
                    code: 'HUMBHA',
                    name: 'HumBha',
                    fullName: 'Hum Bhartiya',
                    summary:
                      'A citizens’ initiative uniting neighbourhoods around shared compassion and civic responsibility.',
                  },
                ]
            ).map((item) => (
              <article className="card card-accent-top" key={item.code}>
                <span className="eyebrow">Initiative</span>
                <h3>{item.name}</h3>
                <p className="card-subtitle">{item.fullName}</p>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Ethos */}
      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Founding Principles"
            title="Mission, Vision &amp; Ethos"
          />
          <div className="grid-3">
            {VALUES_CHARTER.map((val) => (
              <article className="card" key={val.title}>
                <span className="eyebrow">{val.eyebrow}</span>
                <h3>{val.title}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {val.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core Divisions */}
      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Operations"
            title="Divisions of Care"
            lead="Structured field and clinical programmes from emergency rescue through long-term placement."
            action={
              <Link className="btn btn-outline" to="/work">
                Explore All Clinical Units
              </Link>
            }
          />
          <div className="grid-3">
            {CORE_PILLARS.map((pillar) => (
              <article className="card" key={pillar.title}>
                <ArchivalPlate
                  src={pillar.image}
                  plate={pillar.plate}
                  caption={pillar.title}
                />
                <h3>{pillar.title}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {pillar.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Meal Sponsorship */}
      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Daily Nourishment"
            title="Sponsor a Day of Meals"
            lead="Underwrite daily rations and fodder for animals recovering in our care."
          />
          <MealSponsorshipGrid />
        </div>
      </section>

      {/* Field Archive Photographs */}
      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Photographic Ledger"
            title="Moments from the Field"
            lead="Selected dispatches from rescue intake, clinical treatment, and indoor sanctuary quarters. Select any plate to inspect."
            action={
              <Link className="btn btn-outline" to="/stories">
                View Full Photo &amp; Video Archive
              </Link>
            }
          />
          <div className="grid-4">
            {featuredGallery.map((item, idx) => (
              <ArchivalPlate
                key={item.plate}
                src={item.src}
                plate={item.plate}
                caption={item.caption}
                onOpen={() => setLightboxIndex(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Field Video Dispatches */}
      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Field Reels"
            title="From Our Sanctuary &amp; Clinics"
            lead="Recorded treatment sessions and daily shelter life."
            action={
              <Link className="btn btn-outline" to="/stories#video-archive">
                Watch All 14 Field Videos
              </Link>
            }
          />
          <div className="grid-3">
            {featuredVideos.map((video) => (
              <VideoPlate key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* CSR & Institutional Patronage */}
      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Institutional Patronage"
            title="Supporters &amp; CSR Partners"
            lead="Corporate and philanthropic partners may underwrite veterinary equipment, sterilisation drives, sanctuary wards, or rescue ambulances."
            action={
              <Link className="btn" to="/contact">
                Enquire on CSR Partnership
              </Link>
            }
          />
          <div className="grid-4">
            {['PATRON I', 'PATRON II', 'PATRON III', 'PATRON IV'].map((label) => (
              <ArchivalPlate
                key={label}
                plate={label}
                caption="Institutional Partner"
                variant="wide"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Closing Appeal */}
      <section className="band band-dark">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <span className="eyebrow" style={{ color: '#C8A967' }}>
            Stewardship Appeal
          </span>
          <h2 style={{ color: '#F4EFE4' }}>Every Contribution Sustains a Life</h2>
          <p className="lead" style={{ margin: '0 auto 26px' }}>
            Whether through financial patronage, in-kind supplies, or dedicated volunteer hours,
            your support directly funds medical recovery and shelter care.
          </p>
          <div className="btn-row" style={{ justifyContent: 'center' }}>
            <Link className="btn btn-brass" to="/donate">
              Contribute Now
            </Link>
            <Link className="btn btn-light-outline" to="/volunteer">
              Apply to Volunteer
            </Link>
          </div>
        </div>
      </section>

      <MediaLightbox
        items={featuredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
