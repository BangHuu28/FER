// Bước 1: Import hook useState từ thư viện React
import React, { useState } from 'react';

function Counter() {
  // Bước 2: Khai báo state 'count' với giá trị ban đầu là 0 và hàm cập nhật 'setCount'
  const [count, setCount] = useState(0);

  // Bước 3: Định nghĩa hàm xử lý tăng giá trị khi bấm nút
  const handleIncrement = () => {
    setCount(count + 1);
  };

  // Bước 4: Trả về phần tử JSX hiển thị giao diện của Counter
  return (
    <div className="exercise-box">
      <h2>1. Simple Counter</h2>
      {/* Hiển thị số đếm hiện tại */}
      <p>Current Count: <strong>{count}</strong></p>
      {/* Nút bấm gọi hàm handleIncrement khi click */}
      <button onClick={handleIncrement}>Increment</button>
    </div>
  );
}

export default Counter;
