// Bước 1: Import React và custom hook useCart
import React from 'react';
import { useCart } from '../context/CartContext';

function Cart() {
  // Bước 2: Lấy các giá trị giỏ hàng và hàm xử lý từ CartContext thông qua hook useCart
  const { cartItems, removeFromCart, clearCart, totalCount, totalValue } = useCart();

  // Bước 3: Render giao diện giỏ hàng hiển thị các sản phẩm, tổng số lượng và giá trị real-time
  return (
    <div className="cart-box">
      <h3>Your Shopping Cart</h3>

      {cartItems.length === 0 ? (
        <p style={{ color: '#888' }}>Your cart is empty.</p>
      ) : (
        <div>
          {/* Liệt kê từng sản phẩm trong giỏ */}
          {cartItems.map((item) => (
            <div key={item.dish.id} className="cart-item">
              <div>
                <strong>{item.dish.name}</strong>
                <br />
                <span style={{ fontSize: '12px', color: '#666' }}>
                  ${item.dish.price} x {item.quantity}
                </span>
              </div>
              <button
                className="btn-danger"
                style={{ padding: '4px 8px', fontSize: '12px' }}
                onClick={() => removeFromCart(item.dish.id)}
              >
                Remove
              </button>
            </div>
          ))}

          {/* Phần tổng kết giỏ hàng (Real-time updates) */}
          <div className="cart-summary">
            <p style={{ margin: '5px 0' }}>
              Total Items: <strong>{totalCount}</strong>
            </p>
            <p style={{ margin: '5px 0', fontSize: '18px', color: '#28a745' }}>
              Total Value: <strong>${totalValue}</strong>
            </p>

            {/* Nút Clear Cart để làm rỗng giỏ hàng */}
            <button
              className="btn-danger"
              style={{ width: '100%', marginTop: '10px' }}
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
