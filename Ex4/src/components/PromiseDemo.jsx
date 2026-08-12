import React, { useState } from 'react';

function PromiseDemo() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Promise function requirement
  const generateRandomNumberPromise = () => {
    return new Promise((resolve, reject) => {
      const num = Math.floor(Math.random() * 10) + 1; // 1 to 10
      if (num > 5) {
        resolve(num);
      } else {
        reject(`Error (Generated number: ${num} <= 5)`);
      }
    });
  };

  const handleTestPromise = () => {
    setLoading(true);
    setResult(null);
    setError(null);

    generateRandomNumberPromise()
      .then((num) => {
        setResult(`Success! Random number is ${num} (> 5)`);
        setLoading(false);
      })
      .catch((errNotice) => {
        setError(errNotice);
        setLoading(false);
      });
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#ffffff' }}>
      <h3 style={{ borderBottom: '2px solid #dc3545', paddingBottom: '8px', marginTop: 0 }}>
        ES6 Promises Demo
      </h3>

      <p>
        Yêu cầu: Viết Promise hiển thị số ngẫu nhiên lớn hơn 5. Nếu số &le; 5 thì trả về thông báo "Error".
      </p>

      <button
        onClick={handleTestPromise}
        disabled={loading}
        style={{
          padding: '8px 16px',
          backgroundColor: '#0d6efd',
          color: '#ffffff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: 'bold',
          marginBottom: '15px'
        }}
      >
        {loading ? 'Generating Promise...' : 'Test Random Number Promise'}
      </button>

      {result && (
        <div style={{ padding: '10px 15px', backgroundColor: '#d1e7dd', border: '1px solid #badbcc', color: '#0f5132', borderRadius: '4px' }}>
          <strong>Result:</strong> {result}
        </div>
      )}

      {error && (
        <div style={{ padding: '10px 15px', backgroundColor: '#f8d7da', border: '1px solid #f5c2c7', color: '#842029', borderRadius: '4px' }}>
          <strong>Notice:</strong> {error}
        </div>
      )}
    </div>
  );
}

export default PromiseDemo;
