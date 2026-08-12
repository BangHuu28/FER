import React, { useState } from 'react';

const companies = [
  { name: "Company One", category: "Finance", start: 1981, end: 2004 },
  { name: "Company Two", category: "Retail", start: 1992, end: 2008 },
  { name: "Company Three", category: "Auto", start: 1999, end: 2007 },
  { name: "Company Four", category: "Retail", start: 1989, end: 2010 },
  { name: "Company Five", category: "Technology", start: 2009, end: 2014 },
  { name: "Company Six", category: "Finance", start: 1987, end: 2010 },
  { name: "Company Seven", category: "Auto", start: 1986, end: 1996 },
  { name: "Company Eight", category: "Technology", start: 2011, end: 2016 },
  { name: "Company Nine", category: "Retail", start: 1981, end: 1989 }
];

const ages = [33, 12, 20, 16, 5, 54, 21, 44, 61, 13, 15, 45, 25, 64, 32];

const person = {
  name: "Costas",
  address: {
    street: "Lalaland 12"
  }
};

// Counter generator function (Req 11)
const createCounter = () => {
  let count = 0;
  return () => count++;
};
const getNextNumber = createCounter();

// Sum unknown numbers function (Req 8)
const sumUnknownNumbers = (...nums) => nums.reduce((acc, curr) => acc + curr, 0);

// Flatten arguments function (Req 9)
const combineArguments = (...args) => {
  let result = [];
  args.forEach(arg => {
    if (Array.isArray(arg)) {
      result.push(...arg);
    } else {
      result.push(arg);
    }
  });
  return result;
};

// URL query params parser (Req 12)
const parseQueryParams = (url) => {
  const queryString = url.includes('?') ? url.split('?')[1] : url;
  const searchParams = new URLSearchParams(queryString);
  const result = {};
  for (const [key, value] of searchParams.entries()) {
    result[key] = value;
  }
  return result;
};

function CompaniesExercise() {
  const [counterVal, setCounterVal] = useState(getNextNumber());

  // Task 1: company names using forEach
  const companyNames = [];
  companies.forEach(c => companyNames.push(c.name));

  // Task 2: companies started after 1987
  const startedAfter1987 = companies.filter(c => c.start > 1987).map(c => c.name);

  // Task 3: Retail companies with start incremented by 1 (Matching Image 6 layout)
  const retailCompaniesIncremented = companies
    .filter(c => c.category === "Retail")
    .map(c => ({
      ...c,
      start: c.start + 1
    }));

  // Task 4: Sort companies by end date ascending
  const sortedCompaniesByEnd = [...companies].sort((a, b) => a.end - b.end);

  // Task 5: Sort ages descending
  const sortedAgesDesc = [...ages].sort((a, b) => b - a);

  // Task 6: Sum of all ages
  const sumAges = ages.reduce((acc, curr) => acc + curr, 0);

  // Task 7: Object with name & category from companies[0] and print method
  const { name: compName, category: compCat } = companies[0];
  const newCompObj = {
    name: compName,
    category: compCat,
    print() {
      return `Company Name: ${this.name}`;
    }
  };

  // Task 8: Sum unknown numbers test
  const testSumResult = sumUnknownNumbers(10, 20, 30, 40, 50);

  // Task 9: Flatten arguments test
  const testCombineResult = combineArguments(1, "hello", [2, 3, 4], { a: 1 });

  // Task 10: Destructure street from person
  const { address: { street } } = person;

  // Task 12: URL query params test
  const sampleUrl = "https://example.com/page?user=Costas&role=admin&active=true";
  const parsedParams = parseQueryParams(sampleUrl);

  return (
    <div style={{ padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#ffffff' }}>
      <h3 style={{ borderBottom: '2px solid #6f42c1', paddingBottom: '8px', marginTop: 0 }}>
        ES6 Companies, Ages & ES6 Functions Exercises
      </h3>

      {/* Task 1 */}
      <p><strong>1. Company Names (forEach):</strong> {companyNames.join(", ")}</p>

      {/* Task 2 */}
      <p><strong>2. Companies started after 1987:</strong> {startedAfter1987.join(", ")}</p>

      {/* Task 3: Image 6 DOM rendering */}
      <div style={{ marginBottom: '15px' }}>
        <strong>3. Retail companies (start year + 1) - Matching Image 6:</strong>
        <table border="1" cellPadding="8" cellSpacing="0" style={{ borderCollapse: 'collapse', margin: '10px 0', width: '100%', textAlign: 'center' }}>
          <tbody>
            {retailCompaniesIncremented.map((comp, idx) => (
              <tr key={idx}>
                <td style={{ fontWeight: 'bold', width: '40%' }}>{comp.name}</td>
                <td style={{ fontWeight: 'bold', width: '30%' }}>{comp.start}</td>
                <td style={{ fontWeight: 'bold', width: '30%' }}>{comp.end}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Task 4 */}
      <p><strong>4. Companies sorted by end date (ascending):</strong></p>
      <ul>
        {sortedCompaniesByEnd.map((c, i) => (
          <li key={i}>{c.name} (End: {c.end})</li>
        ))}
      </ul>

      {/* Task 5 */}
      <p><strong>5. Ages sorted descending:</strong> {sortedAgesDesc.join(", ")}</p>

      {/* Task 6 */}
      <p><strong>6. Sum of all ages (reduce):</strong> <strong style={{ color: '#d63384' }}>{sumAges}</strong></p>

      {/* Task 7 */}
      <p><strong>7. ES6 Destructured Object & print() method:</strong> {newCompObj.print()}</p>

      {/* Task 8 */}
      <p><strong>8. Function sum of unknown numbers (10,20,30,40,50):</strong> {testSumResult}</p>

      {/* Task 9 */}
      <p><strong>9. Combine arguments function result:</strong> <code>{JSON.stringify(testCombineResult)}</code></p>

      {/* Task 10 */}
      <p><strong>10. Destructured street from person:</strong> <span style={{ color: '#0d6efd', fontWeight: 'bold' }}>{street}</span></p>

      {/* Task 11 */}
      <div style={{ marginBottom: '15px' }}>
        <strong>11. Incrementing counter starting from 0:</strong>{' '}
        <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#198754', marginRight: '10px' }}>{counterVal}</span>
        <button 
          onClick={() => setCounterVal(getNextNumber())}
          style={{ padding: '4px 12px', cursor: 'pointer' }}
        >
          Call Counter Function
        </button>
      </div>

      {/* Task 12 */}
      <div>
        <strong>12. Destructure URL Query Parameters:</strong>
        <div style={{ fontSize: '13px', color: '#6c757d' }}>URL: {sampleUrl}</div>
        <pre style={{ backgroundColor: '#f8f9fa', padding: '8px', borderRadius: '4px', margin: '5px 0' }}>
          {JSON.stringify(parsedParams, null, 2)}
        </pre>
      </div>
    </div>
  );
}

export default CompaniesExercise;
