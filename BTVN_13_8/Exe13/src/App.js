// Bước 1: Import React, useState và các component bài tập useEffect đã xây dựng
import React, { useState } from 'react';
import UserPosts from './components/UserPosts';
import CountdownTimer from './components/CountdownTimer';
import WindowSize from './components/WindowSize';
import ValidatedInput from './components/ValidatedInput';
import './App.css';

function App() {
  // State để test truyền userId prop xuống component UserPosts
  const [selectedUserId, setSelectedUserId] = useState(1);

  // Bước 2: Render ứng dụng chính kết hợp toàn bộ các component bài tập Exe13
  return (
    <div className="container">
      <h1>Exercise 13: React Hook (useEffect)</h1>

      {/* Điều khiển chọn User ID để kiểm tra tính năng refetch data trong UserPosts */}
      <div style={{ marginBottom: '15px', background: '#e9ecef', padding: '10px', borderRadius: '6px' }}>
        <label htmlFor="user-select">Select User ID for Data Fetching: </label>
        <select
          id="user-select"
          value={selectedUserId}
          onChange={(e) => setSelectedUserId(Number(e.target.value))}
        >
          <option value={1}>User 1</option>
          <option value={2}>User 2</option>
          <option value={3}>User 3</option>
          <option value={4}>User 4</option>
        </select>
      </div>

      {/* Render 4 component bài tập */}
      <UserPosts userId={selectedUserId} />
      <CountdownTimer initialValue={10} />
      <WindowSize />
      <ValidatedInput />
    </div>
  );
}

export default App;
