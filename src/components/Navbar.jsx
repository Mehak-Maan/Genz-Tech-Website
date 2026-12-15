import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ vibe, setVibe }) {
  return (
    <div
      className="nav"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 20,
        background: 'rgba(5,5,11,.74)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: '1px solid rgba(255,255,255,.06)',
      }}
    >
      <nav
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '6px 20px',
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '8px 32px',
          boxSizing: 'border-box',
        }}
      >
        <Link
          to="/"
          aria-label="Gen-Z Tech home"
          style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
        >
          <span
            style={{
              display: 'block',
              position: 'relative',
              width: '79px',
              height: '56px',
              overflow: 'hidden',
              flex: 'none',
            }}
          >
            <img
              src="/assets/logo-d076aff3.jpg"
              alt=""
              style={{
                position: 'absolute',
                width: '145px',
                maxWidth: 'none',
                left: '-32px',
                top: '-31px',
                mixBlendMode: 'screen',
              }}
            />
          </span>
          <span
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 700,
              fontSize: '19px',
              letterSpacing: '.18em',
            }}
          >
            GEN-Z <span className="shine">TECH</span>
          </span>
        </Link>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '2px 26px',
            fontSize: '15px',
            fontWeight: 500,
          }}
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nl on' : 'nl')}
          >
            Home
          </NavLink>
          <NavLink
            to="/services"
            className={({ isActive }) => (isActive ? 'nl on' : 'nl')}
          >
            Services
          </NavLink>
          <NavLink
            to="/work"
            className={({ isActive }) => (isActive ? 'nl on' : 'nl')}
          >
            Work
          </NavLink>
          <NavLink
            to="/team"
            className={({ isActive }) => (isActive ? 'nl on' : 'nl')}
          >
            Team
          </NavLink>
          <div
            role="group"
            aria-label="Pick your vibe"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              margin: '0 6px',
            }}
          >
            <span
              style={{
                fontSize: '11px',
                letterSpacing: '.16em',
                color: '#8a8ca6',
              }}
            >
              VIBE
            </span>
            <button
              className="vb"
              onClick={() => setVibe('sunset')}
              aria-pressed={vibe === 'sunset' ? 'true' : 'false'}
              aria-label="Sunset vibe"
              style={{
                background: 'linear-gradient(135deg,#FFC93C,#FF4D8D,#B44CFF)',
              }}
            />
            <button
              className="vb"
              onClick={() => setVibe('cyber')}
              aria-pressed={vibe === 'cyber' ? 'true' : 'false'}
              aria-label="Cyber vibe"
              style={{
                background: 'linear-gradient(135deg,#D4FF3A,#19F0A8,#12D8F2)',
              }}
            />
            <button
              className="vb"
              onClick={() => setVibe('candy')}
              aria-pressed={vibe === 'candy' ? 'true' : 'false'}
              aria-label="Candy vibe"
              style={{
                background: 'linear-gradient(135deg,#FFB3E6,#C77DFF,#7DE3FF)',
              }}
            />
          </div>
          <Link
            to="/contact"
            className="btn"
            style={{
              padding: '11px 22px',
              borderRadius: '999px',
              border: '1.5px solid var(--c4)',
              color: '#ffffff',
            }}
          >
            Let's talk
          </Link>
        </div>
      </nav>
      <div
        className="prog"
        aria-hidden="true"
        style={{ height: '3px', background: 'var(--grad)' }}
      />
    </div>
  );
}
