// Bước 1: Import useState từ React
import React, { useState } from 'react';

function ToggleVisibility() {
  // Bước 2: Khai báo state 'isVisible' với giá trị khởi tạo false (mặc định ẩn văn bản)
  const [isVisible, setIsVisible] = useState(false);

  // Bước 3: Định nghĩa hàm chuyển đổi trạng thái (toggle) giữa true và false
  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  // Bước 4: Trả về JSX render nút bấm và văn bản ẩn/hiện theo điều kiện
  return (
    <div className="exercise-box">
      <h2>3. Toggle Visibility</h2>
      {/* Nút bấm thay đổi nhãn (Show/Hide) dựa vào trạng thái isVisible */}
      <button onClick={handleToggle}>
        {isVisible ? 'Hide' : 'Show'}
      </button>
      
      {/* Sử dụng toán tử điều kiện && để chỉ hiển thị văn bản khi isVisible === true */}
      {isVisible && (
        <p style={{ marginTop: '15px', color: '#28a745' }}>
          This is a toggled text element! Now you see me!
        </p>
      )}
    </div>
  );
}

export default ToggleVisibility;
