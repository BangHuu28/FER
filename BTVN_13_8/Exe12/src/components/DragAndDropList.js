// Bước 1: Import useState từ React
import React, { useState } from 'react';

function DragAndDropList() {
  // Bước 2: Quản lý 2 state theo đúng hướng dẫn bài tập:
  // - 'items': lưu thứ tự hiện tại của danh sách các phần tử
  // - 'draggingItem': lưu vị trí (index) của phần tử đang được kéo (mặc định null)
  const [items, setItems] = useState([
    'Item 1: React Basics',
    'Item 2: State & Props',
    'Item 3: Event Handling',
    'Item 4: Hooks System',
    'Item 5: Custom Components'
  ]);
  const [draggingItem, setDraggingItem] = useState(null);

  // Bước 3: Hàm handleDragStart kích hoạt khi bắt đầu kéo phần tử
  const handleDragStart = (index) => {
    setDraggingItem(index);
  };

  // Bước 4: Hàm handleDragOver cho phép nhận sự kiện thả (drop) bằng e.preventDefault()
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Bước 5: Hàm handleDrop xử lý việc sắp xếp lại danh sách bằng phương thức splice() trong ES6
  const handleDrop = (targetIndex) => {
    if (draggingItem === null || draggingItem === targetIndex) return;

    // Tạo bản sao của mảng items hiện tại
    const updatedItems = [...items];
    
    // Cắt (remove) phần tử đang kéo ra khỏi mảng
    const [draggedContent] = updatedItems.splice(draggingItem, 1);
    
    // Chèn (insert) phần tử vào vị trí targetIndex mới
    updatedItems.splice(targetIndex, 0, draggedContent);

    // Cập nhật lại state items và đặt draggingItem về null
    setItems(updatedItems);
    setDraggingItem(null);
  };

  // Bước 6: Hàm handleDragEnd được kích hoạt khi kết thúc hành động kéo (reset draggingItem về null)
  const handleDragEnd = () => {
    setDraggingItem(null);
  };

  // Bước 7: Render danh sách với thuộc tính draggable="true" và các hàm sự kiện kéo thả
  return (
    <div className="exercise-box">
      <h2>7. Drag and Drop List</h2>
      <p style={{ fontSize: '13px', color: '#666' }}>Drag and drop items to reorder the list:</p>
      
      <ul>
        {items.map((item, index) => (
          <li
            key={index}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(index)}
            onDragEnd={handleDragEnd}
            className={`drag-item ${draggingItem === index ? 'dragging' : ''}`}
          >
            <span>☰ {item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DragAndDropList;
