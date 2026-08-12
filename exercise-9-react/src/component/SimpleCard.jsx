import React from 'react';

// Component con: Title [cite: 15]
function Title({ text }) {
  return <h2 style={{ margin: '0 0 10px 0', color: '#d97706' }}>{text}</h2>;
}

// Component con: Description [cite: 16]
function Description({ text }) {
  return <p style={{ margin: 0, color: '#666', lineHeight: '1.5' }}>{text}</p>;
}

// Component con: Image [cite: 17]
function Image({ url }) {
  return (
    <div style={{ 
      width: '120px', 
      height: '120px', 
      backgroundColor: '#fef08a', 
      border: '2px solid #eab308', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontWeight: 'bold',
      color: '#ca8a04',
      marginRight: '15px',
      flexShrink: 0
    }}>
      {url ? <img src={url} alt="Card visual" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'IMG'}
    </div>
  );
}

// Component cha: SimpleCard [cite: 18]
function SimpleCard({ item }) {
  return (
    <div style={{ 
      display: 'flex', 
      border: '3px solid #2563eb', 
      padding: '10px', 
      maxWidth: '500px', 
      margin: '20px 0',
      fontFamily: 'sans-serif'
    }}>
      <Image url={item.imageUrl} />
      <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <div style={{ border: '1px solid #f97316', padding: '5px', marginBottom: '5px' }}>
          <Title text={item.title} />
        </div>
        <div style={{ border: '1px solid #a3a3a3', padding: '5px', flexGrow: 1 }}>
          <Description text={item.description} />
        </div>
      </div>
    </div>
  );
}

export default SimpleCard;