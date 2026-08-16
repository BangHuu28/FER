// Bước 1: Import useState từ React
import React, { useState } from 'react';

function ControlledInput() {
  // Bước 2: Khai báo state 'text' để lưu giá trị người dùng nhập vào input (khởi tạo là chuỗi rỗng '')
  const [text, setText] = useState('');

  // Bước 3: Định nghĩa hàm xử lý sự kiện onChange khi người dùng gõ văn bản
  const handleChange = (e) => {
    // e.target.value lấy giá trị hiện tại từ ô input
    setText(e.target.value);
  };

  // Bước 4: Trả về JSX với thẻ input và thẻ hiển thị giá trị real-time
  return (
    <div className="exercise-box">
      <h2>2. Controlled Input Field</h2>
      {/* Ô input có giá trị gắn liền với state 'text' */}
      <input
        type="text"
        placeholder="Type something here..."
        value={text}
        onChange={handleChange}
      />
      {/* Hiển thị văn bản trong thời gian thực (real-time) */}
      <p>Typed Text: <span>{text}</span></p>
    </div>
  );
}

export default ControlledInput;
