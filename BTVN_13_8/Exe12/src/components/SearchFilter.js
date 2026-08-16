// Bước 1: Import useState từ React
import React, { useState } from 'react';

function SearchFilter() {
  // Bước 2: Danh sách dữ liệu mẫu cố định để tìm kiếm
  const sampleItems = [
    'Apple',
    'Banana',
    'Cherry',
    'Date',
    'Elderberry',
    'Fig',
    'Grape',
    'Honeydew'
  ];

  // Bước 3: Khai báo state 'searchQuery' để lưu từ khóa tìm kiếm
  const [searchQuery, setSearchQuery] = useState('');

  // Bước 4: Lọc mảng dữ liệu dựa trên từ khóa tìm kiếm (chuyển về chữ thường để không phân biệt hoa/thường)
  const filteredItems = sampleItems.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Bước 5: Render ô nhập từ khóa và danh sách các phần tử đã được lọc
  return (
    <div className="exercise-box">
      <h2>6. Search Filter</h2>
      {/* Ô nhập tìm kiếm */}
      <input
        type="text"
        placeholder="Search fruits..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ marginBottom: '15px', width: '100%', maxWidth: '300px' }}
      />

      {/* Danh sách các phần tử sau khi lọc */}
      <ul>
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <li key={index}>{item}</li>
          ))
        ) : (
          <p style={{ color: '#888' }}>No items found matching "{searchQuery}"</p>
        )}
      </ul>
    </div>
  );
}

export default SearchFilter;
