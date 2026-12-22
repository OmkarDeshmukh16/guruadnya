import React from 'react';
import { Link } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { ArchivalPlate } from '../components/ArchivalPlate.jsx';
import { VALUES_CHARTER } from '../data/programContent.js';
import { CURATED_PHOTOS, TEAM_PHOTOS } from '../data/mediaAssets.js';

export function AboutPage() {
  const { trust } = useTrust();
  const initiatives = trust?.initiatives || [];
  const milestones = trust?.milestones || [];
  const team = trust?.team || [];

  return (
    <div>
      <PageBanner
        eyebrow="Institutional Charter"
        title="About the Trust"
        lead="A registered charitable foundation dedicated to animal welfare and the citizens who stand beside them."
      />

      <section className="band">
        <div className="wrap">
          <div className="mother-charter">
            <span className="eyebrow" style={{ color: '#C8A967' }}>
              Parent Institution
            </span>
            <h3>Guru Aadnya Charitable Trust</h3>
            <p>
              The mother organisation guiding governance, clinical standards, and long-term
              sanctuary operations across DOG&apos;G and HumBha.
            </p>
          </div>
          <div className="grid-2">
            {initiatives.map((item) => (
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

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader eyebrow="Correspondence" title="A Note from Our Founder" />
          <div className="split-layout">
            <ArchivalPlate
              src={CURATED_PHOTOS.founderPortrait.src}
              plate={CURATED_PHOTOS.founderPortrait.plate}
              caption={CURATED_PHOTOS.founderPortrait.caption}
            />
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-editorial)',
                  fontSize: '1.15rem',
                  lineHeight: 1.75,
                }}
              >
                &ldquo;{trust?.founder?.note}&rdquo;
              </p>
              <p style={{ fontWeight: 600, marginBottom: '22px' }}>
                — {trust?.founder?.name || 'Founder & Managing Trustee'}
              </p>
              <div className="btn-row">
                <Link className="btn" to="/volunteer">
                  Join Our Team
                </Link>
                <Link className="btn btn-outline" to="/contact">
                  Write to Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Principles" title="Mission, Vision &amp; Values" />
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

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader eyebrow="Chronicle" title="Our Journey" />
          <div className="split-layout">
            <ol className="chronicle">
              {milestones.map((m) => (
                <li key={m.period}>
                  <span className="chronicle-period">{m.period}</span>
                  <span>{m.detail}</span>
                </li>
              ))}
            </ol>
            <ArchivalPlate
              src={CURATED_PHOTOS.founderDevotion.src}
              plate={CURATED_PHOTOS.founderDevotion.plate}
              caption={CURATED_PHOTOS.founderDevotion.caption}
            />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Leadership &amp; Caretakers" title="In Service &amp; Stewardship" />
          <div className="grid-3">
            {team.map((member, idx) => (
              <article className="card" key={member.role}>
                <ArchivalPlate
                  src={TEAM_PHOTOS[idx % TEAM_PHOTOS.length]}
                  plate={`STAFF 0${idx + 1}`}
                  caption={member.role}
                />
                <h3>{member.name}</h3>
                <p className="muted" style={{ marginBottom: 0 }}>
                  {member.role}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
