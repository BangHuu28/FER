import React from 'react';

function Navbar() {
  return (
    <nav style={{
      backgroundColor: '#4a4a4a',
      padding: '10px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      borderRadius: '4px',
      marginBottom: '20px'
    }}>
      <a href="#home" style={{
        backgroundColor: '#2bb274',
        color: '#ffffff',
        padding: '8px 16px',
        textDecoration: 'none',
        borderRadius: '3px',
        fontWeight: '500'
      }}>Home</a>

      <a href="#search" style={{
        color: '#ffffff',
        textDecoration: 'none',
        fontWeight: '400'
      }}>Search</a>

      <a href="#contact" style={{
        color: '#ffffff',
        textDecoration: 'none',
        fontWeight: '400'
      }}>Contact</a>

      <a href="#login" style={{
        backgroundColor: '#000000',
        color: '#ffffff',
        padding: '8px 16px',
        textDecoration: 'none',
        borderRadius: '3px',
        fontWeight: '500'
      }}>Login</a>
    </nav>
  );
}

export default Navbar;
