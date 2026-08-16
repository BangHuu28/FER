// Bước 1: Import useState và useEffect từ React
import React, { useState, useEffect } from 'react';

function UserPosts({ userId }) {
  // Bước 2: Khai báo state 'posts' với mảng khởi tạo là rỗng []
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Bước 3: Sử dụng useEffect hook để fetch dữ liệu từ API khi component mount và mỗi khi userId thay đổi
  useEffect(() => {
    // Tạo hàm bất đồng bộ (async function) để gọi API
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        const data = await response.json();
        // Cập nhật state posts với dữ liệu lấy được
        setPosts(data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]); // Đặt userId trong mảng phụ thuộc (dependency array)

  // Bước 4: Render danh sách bài viết nhận được từ API
  return (
    <div className="exercise-box">
      <h2>1. Data Fetching (UserPosts)</h2>
      <p>Currently showing posts for <strong>User ID: {userId}</strong></p>

      {loading ? (
        <p>Loading posts...</p>
      ) : (
        <div>
          {posts.map((post) => (
            <div key={post.id} className="post-card">
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserPosts;
