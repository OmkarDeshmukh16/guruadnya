import React from 'react';

export function SectionHeader({ eyebrow, title, lead, action }) {
  return (
    <div className="section-header">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

export function PageBanner({ eyebrow, title, lead }) {
  return (
    <section className="page-banner">
      <div className="wrap">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
