import React from 'react';
import Introduction from './component/Introduction';
import Counter from './component/Counter';
import SimpleCard from './component/SimpleCard';
import SimpleWebsite from './component/SimpleWebsite';

function App() {
  // Dữ liệu mẫu truyền vào cho bài tập SimpleCard 
  const cardData = {
    title: 'A Title',
    description: 'The description goes here.',
    imageUrl: '' // Bạn có thể để trống để hiện chữ "IMG" hoặc điền URL ảnh thật vào đây [cite: 17]
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
        React Components Exercise Progress
      </h1>
      
      <section style={{ margin: '40px 0' }}>
        <h2>Bài 1 & 2: Giới thiệu bản thân</h2>
        <Introduction />
      </section>

      <hr />

      <section style={{ margin: '40px 0' }}>
        <h2>Bài 3: Counter Application</h2>
        <Counter />
      </section>

      <hr />

      <section style={{ margin: '40px 0' }}>
        <h2>Bài 4: Simple Card (Atomic Component Design)</h2>
        <SimpleCard item={cardData} />
      </section>

      <hr />

      <section style={{ margin: '40px 0', border: '1px solid #ddd' }}>
        <h2>Bài 5: Simple Website Layout</h2>
        <SimpleWebsite />
      </section>
    </div>
  );
}

export default App;