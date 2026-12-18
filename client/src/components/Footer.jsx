import React from 'react';
import { Link } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { CrestMark } from './CrestMark.jsx';

export function Footer() {
  const { trust } = useTrust();
  const email = trust?.contact?.email || 'Trust correspondence address pending';
  const phone = trust?.contact?.phone || 'Helpline pending update';
  const regNo =
    trust?.bank?.regNo || '12A & 80G registration particulars pending confirmation';

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
              <CrestMark size={46} tone="light" />
              <div>
                <h3 style={{ marginBottom: 0 }}>Guru Aadnya Charitable Trust</h3>
                <span className="eyebrow" style={{ marginBottom: 0, color: '#C8A967' }}>
                  DOG&apos;G · HumBha
                </span>
              </div>
            </div>
            <p style={{ fontSize: '0.92rem' }}>
              Mother organisation uniting DOG&apos;G (Door Open for Goodwork, GuruAadnya) and
              HumBha (Hum Bhartiya) in dedicated animal rescue, clinical rehabilitation,
              sanctuary stewardship, and civic compassion.
            </p>
          </div>

          <div>
            <h4>Institution</h4>
            <ul className="footer-links">
              <li><Link to="/about">About &amp; Charter</Link></li>
              <li><Link to="/work">Clinical &amp; Rescue Work</Link></li>
              <li><Link to="/sanctuary">Sanctuary &amp; Gaushala</Link></li>
              <li><Link to="/stories">Archival Stories</Link></li>
              <li><Link to="/volunteer">Volunteer Registry</Link></li>
            </ul>
          </div>

          <div>
            <h4>Correspondence &amp; Aid</h4>
            <ul className="footer-links">
              <li><Link to="/donate">Donate &amp; Meal Sponsorship</Link></li>
              <li><Link to="/report">Report an Animal in Need</Link></li>
              <li><Link to="/contact">Contact &amp; CSR Enquiries</Link></li>
              <li style={{ marginTop: '8px' }}>Email: {email}</li>
              <li>Telephone / WhatsApp: {phone}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{regNo}</span>
          <span>© {new Date().getFullYear()} Guru Aadnya Charitable Trust. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
