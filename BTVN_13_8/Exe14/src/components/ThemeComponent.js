// Bước 1: Import React và custom hook useTheme
import React from 'react';
import { useTheme } from '../context/ThemeContext';

function ThemeComponent() {
  // Bước 2: Truy cập theme và hàm toggleTheme từ ThemeContext thông qua hook useTheme
  const { theme, currentTheme, toggleTheme } = useTheme();

  // Bước 3: Render button và container với kiểu dáng động (dynamic style) áp dụng từ theme
  return (
    <div className="exercise-box">
      <h2>1. Theme Switcher (useContext)</h2>
      <div
        className="theme-container"
        style={{
          backgroundColor: theme.background,
          color: theme.foreground
        }}
      >
        <p style={{ margin: '0 0 15px 0', fontWeight: 'bold' }}>
          Current Mode: {currentTheme.toUpperCase()}
        </p>
        
        {/* Nút bấm đổi theme có background và color thích ứng động */}
        <button
          onClick={toggleTheme}
          style={{
            backgroundColor: theme.foreground,
            color: theme.background,
            border: 'none',
            padding: '10px 20px',
            fontWeight: 'bold',
            borderRadius: '4px'
          }}
        >
          Toggle to {currentTheme === 'light' ? 'Dark' : 'Light'} Theme
        </button>
      </div>
    </div>
  );
}

export default ThemeComponent;
