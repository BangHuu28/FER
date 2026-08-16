// Bước 1: Import React và custom hook useCart
import React from 'react';
import { useCart } from '../context/CartContext';

function DishesList() {
  // Bước 2: Lấy danh sách món ăn (dishes) và hàm addToCart từ CartContext
  const { dishes, addToCart } = useCart();

  // Bước 3: Render danh sách các món ăn với nút "Add to Cart"
  return (
    <div>
      <h3>Available Dishes</h3>
      {dishes.map((dish) => (
        <div key={dish.id} className="dish-card">
          <h4>
            {dish.name} {dish.label && <span style={{ color: 'orange', fontSize: '12px' }}>[{dish.label}]</span>}
          </h4>
          <div className="price">${dish.price}</div>
          <p style={{ fontSize: '13px', color: '#666' }}>{dish.description}</p>
          {/* Nút bấm gọi hàm addToCart truyền thông tin món ăn */}
          <button onClick={() => addToCart(dish)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default DishesList;
