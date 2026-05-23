import React, { useState, useRef, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen]       = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setProfileOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <nav className="navbar">
      {/* Search */}
      <div className="navbar__search">
        <svg className="navbar__search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="text" placeholder="Find influencers to collaborate with" />
      </div>

      {/* Right actions */}
      <div className="navbar__actions" ref={wrapperRef}>
        <button className="navbar__btn navbar__btn--upgrade" onClick={() => alert('Upgrade coming soon!')}>
          ⚡ Upgrade
        </button>
        <button className="navbar__btn navbar__btn--campaign" onClick={() => alert('Create Campaign coming soon!')}>
          + Create Campaign
        </button>

        {/* Avatar */}
        <div className="navbar__profile-wrap">
          <button
            className="navbar__avatar"
            onClick={() => { setProfileOpen(p => !p); setMenuOpen(false); }}
            aria-label="Profile menu"
          >A</button>

          {profileOpen && (
            <div className="navbar__dropdown">
              <div className="navbar__dropdown-header">
                <div className="navbar__dropdown-avatar">A</div>
                <div>
                  <div className="navbar__dropdown-name">Abhigyan Pandey</div>
                  <div className="navbar__dropdown-email">abhigyan.pandey@getreelax.com</div>
                </div>
              </div>
              <hr className="navbar__dropdown-divider" />
              <button className="navbar__dropdown-item" onClick={() => alert('My Account')}>👤 My Account</button>
              <button className="navbar__dropdown-item" onClick={() => alert('Billing')}>💳 Billing</button>
              <button className="navbar__dropdown-item" onClick={() => alert('Settings')}>⚙️ Settings</button>
              <hr className="navbar__dropdown-divider" />
              <button className="navbar__dropdown-item navbar__dropdown-item--logout" onClick={() => alert('Logged out')}>🚪 Logout</button>
            </div>
          )}
        </div>

        {/* Hamburger */}
        <div className="navbar__profile-wrap">
          <button
            className="navbar__menu-btn"
            onClick={() => { setMenuOpen(m => !m); setProfileOpen(false); }}
            aria-label="Main menu"
          >
            <span /><span /><span />
          </button>

          {menuOpen && (
            <div className="navbar__dropdown navbar__dropdown--menu">
              <button className="navbar__dropdown-item" onClick={() => alert('Dashboard')}>📊 Dashboard</button>
              <button className="navbar__dropdown-item" onClick={() => alert('Campaigns')}>📢 Campaigns</button>
              <button className="navbar__dropdown-item" onClick={() => alert('Influencers')}>🌟 Influencers</button>
              <button className="navbar__dropdown-item" onClick={() => alert('Analytics')}>📈 Analytics</button>
              <button className="navbar__dropdown-item" onClick={() => alert('Plans')}>💼 Plans</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
