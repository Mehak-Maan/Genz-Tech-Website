import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid #1c1c30', background: '#04040a' }}>
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '64px 32px 40px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '40px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            flex: '2 1 280px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                display: 'block',
                position: 'relative',
                width: '94px',
                height: '67px',
                overflow: 'hidden',
                flex: 'none',
              }}
            >
              <img
                src="/assets/logo-d076aff3.jpg"
                alt=""
                style={{
                  position: 'absolute',
                  width: '173px',
                  maxWidth: 'none',
                  left: '-39px',
                  top: '-37px',
                  mixBlendMode: 'screen',
                }}
              />
            </span>
            <span
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontWeight: 700,
                fontSize: '22px',
                letterSpacing: '.18em',
              }}
            >
              GEN-Z <span className="shine">TECH</span>
            </span>
          </div>
          <p
            style={{
              margin: 0,
              color: '#A7A9BE',
              fontStyle: 'italic',
              fontSize: '17px',
            }}
          >
            Turning Ideas into Technology
          </p>
          <p
            style={{
              margin: 0,
              maxWidth: '360px',
              color: '#8a8ca6',
              fontSize: '15px',
              lineHeight: 1.6,
            }}
          >
            A young tech studio building web, mobile and AI products.
          </p>
        </div>
        <div
          style={{
            flex: '1 1 160px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          <span
            style={{ color: '#fff', fontWeight: 600, marginBottom: '8px' }}
          >
            Pages
          </span>
          <Link to="/" style={{ padding: '6px 0', color: '#A7A9BE' }} className="nl">
            Home
          </Link>
          <Link to="/services" style={{ padding: '6px 0', color: '#A7A9BE' }} className="nl">
            Services
          </Link>
          <Link to="/work" style={{ padding: '6px 0', color: '#A7A9BE' }} className="nl">
            Work
          </Link>
          <Link to="/team" style={{ padding: '6px 0', color: '#A7A9BE' }} className="nl">
            Team
          </Link>
          <Link to="/contact" style={{ padding: '6px 0', color: '#A7A9BE' }} className="nl">
            Contact
          </Link>
        </div>
        <div
          style={{
            flex: '1 1 200px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            color: '#A7A9BE',
            fontSize: '15px',
          }}
        >
          <span
            style={{ color: '#fff', fontWeight: 600, marginBottom: '4px' }}
          >
            Say hi
          </span>
          <a href="mailto:info.genz319@gmail.com" className="nl" style={{ padding: 0 }}>info.genz319@gmail.com</a>
          <a href="tel:+923127413847" className="nl" style={{ padding: 0 }}>0312 7413847</a>
          <a href="https://wa.me/923127413847" target="_blank" rel="noopener noreferrer" className="nl" style={{ padding: 0 }}>WhatsApp</a>
          <span>[YOUR CITY]</span>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #12121f' }}>
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '20px 32px',
            boxSizing: 'border-box',
            color: '#8a8ca6',
            fontSize: '14px',
          }}
        >
          © 2026 Gen-Z Tech. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
