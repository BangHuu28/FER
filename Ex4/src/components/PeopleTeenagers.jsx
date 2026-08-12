import React from 'react';

function PeopleTeenagers() {
  const people = [
    { name: 'Jack', age: 50 },
    { name: 'Michael', age: 9 },
    { name: 'John', age: 40 },
    { name: 'Ann', age: 19 },
    { name: 'Elisabeth', age: 16 }
  ];

  // 1. Find the first person who is a teenager (age >= 10 and age <= 20)
  const firstTeenager = people.find(p => p.age >= 10 && p.age <= 20);

  // 2. Find all persons who are teenagers (age >= 10 and age <= 20)
  const allTeenagers = people.filter(p => p.age >= 10 && p.age <= 20);

  // 3. Check if every person is teenager
  const isEveryTeenager = people.every(p => p.age >= 10 && p.age <= 20);

  // 4. Check if any person is teenager
  const isAnyTeenager = people.some(p => p.age >= 10 && p.age <= 20);

  return (
    <div style={{ padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#ffffff' }}>
      <h3 style={{ borderBottom: '2px solid #007bff', paddingBottom: '8px', marginTop: 0 }}>
        ES6 Array Methods: People Teenagers
      </h3>

      <p>
        <strong>1. First teenager in people array: </strong>
        {firstTeenager ? `${firstTeenager.name} (age ${firstTeenager.age})` : 'None'}
      </p>

      <p>
        <strong>2. All teenagers in people array: </strong>
        {allTeenagers.map(p => `${p.name} (${p.age})`).join(', ')}
      </p>

      <p>
        <strong>3. Is every person a teenager? </strong>
        <span style={{ color: isEveryTeenager ? 'green' : 'red', fontWeight: 'bold' }}>
          {String(isEveryTeenager)}
        </span>
      </p>

      <p>
        <strong>4. Is any person a teenager? </strong>
        <span style={{ color: isAnyTeenager ? 'green' : 'red', fontWeight: 'bold' }}>
          {String(isAnyTeenager)}
        </span>
      </p>
    </div>
  );
}

export default PeopleTeenagers;
