import React from 'react';

function SimpleWebsite() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f4', minHeight: '100vh' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#e67e22', padding: '20px', textAlign: 'center' }}>
        <div style={{ 
          backgroundColor: '#fff', 
          display: 'inline-block', 
          padding: '10px 40px', 
          marginBottom: '10px',
          border: '1px solid #ccc'
        }}>
          <h1 style={{ color: '#e67e22', margin: 0, fontSize: '24px' }}>FPT Education</h1>
          <h2 style={{ color: '#d35400', margin: 0, fontSize: '18px', letterSpacing: '2px' }}>FPT UNIVERSITY</h2>
        </div>
        <nav style={{ marginTop: '10px' }}>
          <a href="#home" style={{ margin: '0 10px', color: '#fff', textDecoration: 'none' }}>Home</a>
          <a href="#about" style={{ margin: '0 10px', color: '#fff', textDecoration: 'none' }}>About</a>
          <a href="#contact" style={{ margin: '0 10px', color: '#fff', textDecoration: 'none' }}>Contact</a>
        </nav>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px', textAlign: 'center' }}>
        {/* Section About */}
        <section id="about" style={{ marginBottom: '40px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold' }}>About</h3>
          <p style={{ color: '#333' }}>This is the about section of the website.</p>
        </section>

        {/* Section Contact */}
        <section id="contact" style={{ marginBottom: '40px' }}>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold' }}>Contact</h3>
          <p style={{ color: '#333' }}>For any inquiries, please contact us at example@example.com.</p>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ backgroundColor: '#f5d6a7', padding: '15px', textAlign: 'center', color: '#fff' }}>
        <p style={{ margin: 0, color: '#7f8c8d' }}>© 2023 Website. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default SimpleWebsite;