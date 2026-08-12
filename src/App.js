import React, { useState } from 'react';
import Header from './component/Header';
import HeroBanner from './component/HeroBanner';
import ProductList from './component/ProductList';

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (product) => {
    setCartCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="App bg-light min-vh-100">
      <Header cartCount={cartCount} />
      <HeroBanner />
      <ProductList onAddToCart={handleAddToCart} />
      <footer className="bg-dark text-white text-center py-3 mt-5">
        <p className="mb-0">© 2026 Store. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
