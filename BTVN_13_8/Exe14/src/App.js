// Bước 1: Import React và các Context Provider cùng các Component đã xây dựng
import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import ThemeComponent from './components/ThemeComponent';
import DishesList from './components/DishesList';
import Cart from './components/Cart';
import './App.css';

function App() {
  // Bước 2: Bọc ứng dụng trong ThemeProvider và CartProvider để chia sẻ dữ liệu ngữ cảnh (Context)
  return (
    <div className="container">
      <h1>Exercise 14: React Hook (useContext)</h1>

      {/* Bài 1: Theme Switcher sử dụng ThemeProvider */}
      <ThemeProvider>
        <ThemeComponent />
      </ThemeProvider>

      {/* Bài 2 & 3: Cart Application sử dụng CartProvider */}
      <div className="exercise-box">
        <h2>2 & 3. Cart Application (Real-time useContext)</h2>
        <CartProvider>
          <div className="cart-app-grid">
            <DishesList />
            <Cart />
          </div>
        </CartProvider>
      </div>
    </div>
  );
}

export default App;
