import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTrust } from '../context/TrustContext.jsx';
import { CrestMark } from './CrestMark.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Our Work' },
  { to: '/sanctuary', label: 'Sanctuary' },
  { to: '/stories', label: 'Stories' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/report', label: 'Report' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const { trust } = useTrust();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="utility-bar">
        <div className="wrap">
          <span>
            Guru Aadnya Charitable Trust · Mother Institution of DOG&apos;G &amp; HumBha
          </span>
          <span>
            Emergency Animal Aid:{' '}
            <Link to="/report">Submit Urgent Rescue Dispatch</Link>
            {trust?.contact?.phone ? ` · ${trust.contact.phone}` : ''}
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap">
          <Link className="brand-lockup" to="/" onClick={() => setMenuOpen(false)}>
            <CrestMark size={42} tone="dark" />
            <div className="brand-text">
              <span className="brand-title">Guru Aadnya</span>
              <span className="brand-sub">Charitable Trust</span>
            </div>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>

          <nav
            id="primary-navigation"
            className={`primary-nav ${menuOpen ? 'open' : ''}`}
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/donate"
              className="nav-donate"
              onClick={() => setMenuOpen(false)}
            >
              Donate
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
}
