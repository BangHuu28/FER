import React from 'react';

function ArrayReduce() {
  const array = [1, 2, 3, 4];

  // Sum using reduce with arrow function
  const sum = array.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

  // Product using reduce with arrow function
  const product = array.reduce((accumulator, currentValue) => accumulator * currentValue, 1);

  return (
    <div style={{ padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#ffffff' }}>
      <h3 style={{ borderBottom: '2px solid #28a745', paddingBottom: '8px', marginTop: 0 }}>
        ES6 Array Reduce & Arrow Functions
      </h3>

      <p><strong>Mảng ban đầu:</strong> <code>[1, 2, 3, 4]</code></p>
      
      <p>
        <strong>1. Sum of elements (using reduce + arrow function): </strong>
        <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#0d6efd' }}>{sum}</span>
      </p>

      <p>
        <strong>2. Product of elements (using reduce + arrow function): </strong>
        <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#198754' }}>{product}</span>
      </p>
    </div>
  );
}

export default ArrayReduce;
