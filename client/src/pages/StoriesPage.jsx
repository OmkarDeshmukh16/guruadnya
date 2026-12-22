import React, { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import { PageBanner, SectionHeader } from '../components/SectionHeader.jsx';
import { ArchivalPlate } from '../components/ArchivalPlate.jsx';
import { MediaLightbox, VideoPlate } from '../components/MediaViewer.jsx';
import { FIELD_GALLERY, FIELD_VIDEOS, STORY_PHOTOS } from '../data/mediaAssets.js';

const CATEGORIES = ['All', 'Rescue & Trauma', 'Dermatology Ward', 'Adoption & Sanctuary'];

export function StoriesPage() {
  const [category, setCategory] = useState('All');
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getStories(category)
      .then((res) => {
        if (active) setStories(res.data || []);
      })
      .catch(() => {
        if (active) setStories([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [category]);

  return (
    <div>
      <PageBanner
        eyebrow="Case Records & Visual Archive"
        title="Success Stories &amp; Field Archive"
        lead="Behind every recorded statistic is an individual animal granted recovery, dignity, and a second chance."
      />

      <section className="band">
        <div className="wrap">
          <SectionHeader eyebrow="Clinical Ledger" title="Recorded Recoveries &amp; Placements" />

          <div className="filter-tabs" role="tablist" aria-label="Filter stories by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-tab ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="muted">Loading archival records…</p>
          ) : (
            <div className="grid-3">
              {stories.map((story) => (
                <article className="card card-accent-top" key={story.slug}>
                  <ArchivalPlate
                    src={STORY_PHOTOS[story.slug]}
                    plate={story.plateNumber}
                    caption={story.category}
                  />
                  <div className="story-meta">
                    <span className="eyebrow" style={{ marginBottom: 0 }}>
                      {story.category}
                    </span>
                    <span className="badge-outcome">{story.outcome}</span>
                  </div>
                  <h3>{story.title}</h3>
                  <p className="muted" style={{ marginBottom: 0 }}>
                    {story.summary}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="band band-alt">
        <div className="wrap">
          <SectionHeader
            eyebrow="Photographic Plates"
            title="Sanctuary &amp; Rescue Gallery"
            lead="Sixteen documented moments across street rescues, diagnostic clinics, recovery wards, and sanctuary rest. Click any plate to inspect."
          />
          <div className="grid-4">
            {FIELD_GALLERY.map((plate, idx) => (
              <ArchivalPlate
                key={plate.plate}
                src={plate.src}
                plate={plate.plate}
                caption={plate.caption}
                onOpen={() => setLightboxIndex(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="video-archive">
        <div className="wrap">
          <SectionHeader
            eyebrow="Motion Archive"
            title="Field &amp; Treatment Video Dispatches"
            lead="Complete set of fourteen recorded clips from veterinary treatments, ward care, and everyday shelter life."
          />
          <div className="grid-3">
            {FIELD_VIDEOS.map((video) => (
              <VideoPlate key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      <MediaLightbox
        items={FIELD_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
