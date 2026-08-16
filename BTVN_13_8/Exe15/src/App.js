// Bước 1: Import React và các component bài tập sử dụng useReducer
import React from 'react';
import CounterReducer from './components/CounterReducer';
import QuestionBank from './components/QuestionBank';
import './App.css';

function App() {
  // Bước 2: Render ứng dụng chính kết hợp 2 bài tập useReducer
  return (
    <div className="container">
      <h1>Exercise 15: React Hook (useReducer)</h1>
      <CounterReducer />
      <QuestionBank />
    </div>
  );
}

export default App;
