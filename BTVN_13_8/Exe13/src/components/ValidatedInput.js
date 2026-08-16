// Bước 1: Import useState và useEffect từ React
import React, { useState, useEffect } from 'react';

function ValidatedInput({
  validationFunction = (val) => val.trim().length >= 5,
  errorMessage = 'Input must be at least 5 characters long'
}) {
  // Bước 2: Khai báo các state 'value' (giá trị nhập) và 'isValid' (trạng thái hợp lệ)
  const [value, setValue] = useState('');
  const [isValid, setIsValid] = useState(true);

  // Bước 3: Sử dụng useEffect để thực hiện kiểm tra (validate) mỗi khi 'value' hoặc 'validationFunction' thay đổi
  useEffect(() => {
    // Nếu ô nhập rỗng thì có thể mặc định coi là valid hoặc kiểm tra trực tiếp
    if (value === '') {
      setIsValid(true);
    } else {
      setIsValid(validationFunction(value));
    }
  }, [value, validationFunction]); // Mảng phụ thuộc chứa value và validationFunction

  // Bước 4: Render ô input và thông báo lỗi hiển thị theo điều kiện isValid
  return (
    <div className="exercise-box">
      <h2>4. Form Input Validation</h2>
      <label style={{ display: 'block', marginBottom: '8px' }}>
        Test Input (Min 5 chars):
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={isValid ? '' : 'error'}
        placeholder="Type at least 5 characters..."
        style={{ width: '100%', maxWidth: '300px' }}
      />
      {/* Hiển thị thông báo lỗi khi isValid là false */}
      {!isValid && <p className="error-message">{errorMessage}</p>}
    </div>
  );
}

export default ValidatedInput;
