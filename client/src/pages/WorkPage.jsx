import React from 'react';
import { useTrust } from '../context/TrustContext.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { ArchivalPlate } from '../components/ArchivalPlate.jsx';
import { VideoPlate } from '../components/MediaViewer.jsx';
import { CORE_PILLARS, TREATMENT_UNITS } from '../data/programContent.js';
import { CURATED_PHOTOS, FIELD_VIDEOS } from '../data/mediaAssets.js';

export function WorkPage() {
  const { trust } = useTrust();
  const reportUrl = trust?.socials?.annualReportUrl;
  const treatmentVideo = FIELD_VIDEOS.find((v) => v.id === 'treatment') || FIELD_VIDEOS[0];
  const recoveryVideos = FIELD_VIDEOS.filter((v) => v.id !== treatmentVideo?.id).slice(0, 2);

  return (
    <div>
      <PageBanner
        eyebrow="Field & Clinical Operations"
        title="Our Work"
        lead="Round-the-clock stewardship—from the first distress call through surgical recovery and safe placement."
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Core Programmes" title="Six Pillars of Field Action" />
          <div className="grid-3">
            {CORE_PILLARS.map((item) => (
              <article className="card" key={item.title}>
                <ArchivalPlate src={item.image} plate={item.plate} caption={item.title} />
                <h3>{item.title}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Veterinary Infrastructure"
            title="Specialised Treatment Units"
            lead="Segregated medical wards structured for trauma, wound care, dermatology, oncology, and surgical recovery."
          />
          <div className="grid-3">
            {TREATMENT_UNITS.map((unit) => (
              <article className="card card-accent-top" key={unit.title}>
                <ArchivalPlate src={unit.image} plate={unit.plate} caption={unit.title} />
                <h3>{unit.title}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {unit.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {treatmentVideo && (
        <section className="band">
          <div className="wrap">
            <SectionHeader
              eyebrow="Clinical Footage"
              title="Treatment &amp; Recovery in Practice"
              lead="Direct recordings from clinical wound dressing and rehabilitation wards."
            />
            <div className="grid-3">
              <VideoPlate video={treatmentVideo} />
              {recoveryVideos.map((v) => (
                <VideoPlate key={v.id} video={v} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Preventive Public Health"
            title="Sterilisation &amp; Anti-Rabies Immunisation"
          />
          <div className="split-layout">
            <ArchivalPlate
              src={CURATED_PHOTOS.abcFeature.src}
              plate={CURATED_PHOTOS.abcFeature.plate}
              caption={CURATED_PHOTOS.abcFeature.caption}
            />
            <div>
              <p className="lead" style={{ color: 'var(--ink)' }}>
                Humane population management and community immunity.
              </p>
              <p className="muted">
                Systematic sterilisation remains the most humane and scientifically grounded method
                to stabilise street dog populations and reduce human-animal conflict. Every dog
                sterilised under our programme receives anti-rabies vaccination and supervised
                post-operative convalescence prior to returning to its territory.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeader
            eyebrow="Annual Disclosure"
            title="Programmes, Milestones &amp; Annual Report"
          />
          <p className="muted" style={{ marginBottom: '16px' }}>
            {reportUrl ? (
              <a className="btn" href={reportUrl} target="_blank" rel="noopener noreferrer">
                Download Annual Impact Report (PDF)
              </a>
            ) : (
              'Annual audited impact report link will be published here upon trustee ratification.'
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
