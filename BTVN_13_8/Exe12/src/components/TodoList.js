// Bước 1: Import useState từ React
import React, { useState } from 'react';

function TodoList() {
  // Bước 2: Khai báo state 'todos' lưu danh sách các việc cần làm (mảng) và 'input' lưu nội dung đang nhập
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  // Bước 3: Định nghĩa hàm thêm công việc mới vào danh sách
  const handleAddTodo = (e) => {
    e.preventDefault();
    // Kiểm tra nếu ô nhập không rỗng
    if (input.trim() !== '') {
      // Thêm item mới vào mảng todos cũ (sử dụng spread operator ...)
      setTodos([...todos, input]);
      // Xóa nội dung ô input về rỗng
      setInput('');
    }
  };

  // Bước 4: Định nghĩa hàm xóa một công việc khỏi mảng theo chỉ số index
  const handleDeleteTodo = (indexToDelete) => {
    // Dùng method filter để giữ lại các phần tử có index khác indexToDelete
    setTodos(todos.filter((_, index) => index !== indexToDelete));
  };

  // Bước 5: Render giao diện form nhập và danh sách todos
  return (
    <div className="exercise-box">
      <h2>4. Todo List</h2>
      {/* Form nhập công việc mới */}
      <form onSubmit={handleAddTodo} style={{ marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="Enter a new todo item..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Add Todo</button>
      </form>

      {/* Hiển thị danh sách todo */}
      <ul>
        {todos.length === 0 ? (
          <p style={{ color: '#888' }}>No todo items yet.</p>
        ) : (
          todos.map((todo, index) => (
            <li key={index}>
              <span>{todo}</span>
              {/* Nút xóa bên cạnh từng công việc */}
              <button
                className="btn-danger"
                onClick={() => handleDeleteTodo(index)}
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default TodoList;
