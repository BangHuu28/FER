import React from 'react';

function JsxDisplay() {
  const courses = ["React", "ReactNative", "NodeJs"];

  return (
    <div style={{ padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#ffffff' }}>
      {/* Display text (Image 4) */}
      <h1 style={{ color: '#0000ff', fontWeight: 'bold', fontSize: '36px', margin: '0 0 20px 0' }}>
        This is JSX
      </h1>

      {/* Course names list (Image 5) */}
      <div>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', margin: '0 0 10px 0' }}>
          Course names
        </h2>
        <ul style={{ fontSize: '20px', lineHeight: '1.8', paddingLeft: '30px' }}>
          {courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default JsxDisplay;
