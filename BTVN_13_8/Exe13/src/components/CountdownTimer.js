// Bước 1: Import useState và useEffect từ React
import React, { useState, useEffect } from 'react';

function CountdownTimer({ initialValue = 10 }) {
  // Bước 2: Khai báo state 'timeRemaining' với giá trị khởi tạo từ prop 'initialValue'
  const [timeRemaining, setTimeRemaining] = useState(initialValue);

  // Bước 3: Đặt hook useEffect để cập nhật đếm ngược mỗi 1 giây (1000ms)
  useEffect(() => {
    // Nếu thời gian đã về 0 hoặc nhỏ hơn, dừng lại không thiết lập bộ đếm thời gian
    if (timeRemaining <= 0) {
      return;
    }

    // Tạo interval đếm ngược giảm 1 đơn vị mỗi giây
    const timerId = setInterval(() => {
      setTimeRemaining((prevTime) => prevTime - 1);
    }, 1000);

    // Trả về cleanup function để dọn dẹp bộ đếm khi unmount hoặc khi timeRemaining thay đổi
    return () => {
      clearInterval(timerId);
    };
  }, [timeRemaining]); // Dependency array chứa timeRemaining

  // Bước 4: Render thông tin đếm ngược
  return (
    <div className="exercise-box">
      <h2>2. Countdown Timer</h2>
      <h3 style={{ color: timeRemaining === 0 ? '#dc3545' : '#28a745' }}>
        Time Remaining: {timeRemaining}
      </h3>
      {timeRemaining === 0 && <p style={{ color: '#dc3545' }}>Timer finished!</p>}
    </div>
  );
}

export default CountdownTimer;
