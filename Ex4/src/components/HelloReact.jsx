import React from 'react';

function HelloReact() {
  return (
    <div style={{ padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#fafafa' }}>
      {/* Hello React Text (Image 1) */}
      <h1 style={{ fontSize: '32px', margin: '0 0 20px 0' }}>
        Hello <span style={{ color: '#0000ff', fontWeight: 'bold' }}>React</span>
      </h1>

      {/* React Logo & Subtext (Image 2) */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginTop: '20px' }}>
        {/* SVG React Logo */}
        <svg width="150" height="150" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="0" cy="0" r="2.05" fill="#00d8ff"/>
          <g stroke="#00d8ff" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>

        <hr style={{ width: '80%', margin: '20px 0 10px 0', borderColor: '#007791' }} />

        <p style={{ fontStyle: 'italic', fontFamily: 'Georgia, serif', color: '#004085', fontSize: '18px', margin: '5px 0' }}>
          This is the React logo!
        </p>
        <p style={{ fontStyle: 'italic', color: '#6c757d', fontSize: '14px', margin: '0 0 15px 0' }}>
          (I don't know why it is here either)
        </p>

        <p style={{ fontSize: '16px', color: '#212529', margin: '10px 0 0 0' }}>
          The library for web and native user interfaces
        </p>
      </div>
    </div>
  );
}

export default HelloReact;
