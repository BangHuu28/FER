import React from 'react';
import Navbar from './components/Navbar';
import HelloReact from './components/HelloReact';
import JsxDisplay from './components/JsxDisplay';
import PeopleTeenagers from './components/PeopleTeenagers';
import ArrayReduce from './components/ArrayReduce';
import CompaniesExercise from './components/CompaniesExercise';
import ShapesExercise from './components/ShapesExercise';
import PromiseDemo from './components/PromiseDemo';

function App() {
  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#2c3e50', marginBottom: '8px' }}>Exercise 4: JSX & ES6</h1>
        <p style={{ color: '#7f8c8d' }}>FPT University - FER Course Exercises</p>
      </header>

      {/* Section 1: Navbar */}
      <Navbar />

      {/* Section 2: Hello React & React Logo */}
      <HelloReact />

      {/* Section 3: JSX Display */}
      <JsxDisplay />

      {/* Section 4: People Teenagers */}
      <PeopleTeenagers />

      {/* Section 5: Array Reduce */}
      <ArrayReduce />

      {/* Section 6: Companies & ES6 Functions */}
      <CompaniesExercise />

      {/* Section 7: Shapes Classes */}
      <ShapesExercise />

      {/* Section 8: Promises Demo */}
      <PromiseDemo />
    </div>
  );
}

export default App;
