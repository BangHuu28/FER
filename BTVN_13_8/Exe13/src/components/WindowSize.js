// Bước 1: Import useState và useEffect từ React
import React, { useState, useEffect } from 'react';

function WindowSize() {
  // Bước 2: Khai báo state 'windowSize' lưu kích thước chiều rộng và chiều cao của cửa sổ
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  // Bước 3: Thiết lập useEffect để lắng nghe sự kiện 'resize' của trình duyệt
  useEffect(() => {
    // Hàm cập nhật state khi kích thước màn hình thay đổi
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    // Đăng ký sự kiện resize trên đối tượng window
    window.addEventListener('resize', handleResize);

    // Trả về hàm dọn dẹp (cleanup function) tháo bỏ lắng nghe sự kiện khi component unmount
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Mảng phụ thuộc rỗng [] chỉ chạy 1 lần khi component mount

  // Bước 4: Render kích thước cửa sổ hiện tại
  return (
    <div className="exercise-box">
      <h2>3. Window Resize Listener</h2>
      <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
        Window size: {windowSize.width} x {windowSize.height}
      </p>
      <p style={{ fontSize: '12px', color: '#666' }}>Try resizing your browser window to see updates.</p>
    </div>
  );
}

export default WindowSize;
