// Bước 1: Import useState từ React
import React, { useState } from 'react';

function ColorSwitcher() {
  // Bước 2: Khai báo state 'selectedColor' với màu mặc định ban đầu (ví dụ: 'white')
  const [selectedColor, setSelectedColor] = useState('white');

  // Bước 3: Định nghĩa hàm xử lý khi chọn màu từ dropdown select
  const handleColorChange = (e) => {
    setSelectedColor(e.target.value);
  };

  // Bước 4: Trả về JSX chứa ô chọn màu (select) và div hiển thị màu sắc
  return (
    <div className="exercise-box">
      <h2>5. Color Switcher</h2>
      {/* Dropdown danh sách các màu */}
      <label htmlFor="color-select" style={{ marginRight: '10px' }}>Select Color: </label>
      <select id="color-select" value={selectedColor} onChange={handleColorChange}>
        <option value="white">White</option>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="yellow">Yellow</option>
      </select>

      {/* Khối div áp dụng backgroundColor động dựa trên state selectedColor */}
      <div
        className="color-display-box"
        style={{
          backgroundColor: selectedColor,
          color: selectedColor === 'blue' || selectedColor === 'red' || selectedColor === 'green' ? '#fff' : '#000'
        }}
      >
        Selected Color: {selectedColor.toUpperCase()}
      </div>
    </div>
  );
}

export default ColorSwitcher;
