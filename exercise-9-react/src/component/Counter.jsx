import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', margin: '10px 0' }}>
      <h2>Bộ đếm (Counter App)</h2>
      <h3 style={{ fontSize: '2rem', color: '#007bff' }}>{count}</h3>
      <div>
        <button 
          onClick={() => setCount(count - 1)} 
          style={{ marginRight: '10px', padding: '10px 20px', cursor: 'pointer' }}
        >
          Giảm (-)
        </button>
        <button 
          onClick={() => setCount(count + 1)} 
          style={{ padding: '10px 20px', cursor: 'pointer' }}
        >
          Tăng (+)
        </button>
      </div>
    </div>
  );
}

export default Counter;