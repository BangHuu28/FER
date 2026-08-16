// Bước 1: Import useReducer từ React
import React, { useReducer } from 'react';

// Bước 2: Định nghĩa hàm counterReducer xử lý các hành động cập nhật state
// Reducer nhận vào state hiện tại và action được gửi đến (dispatch)
const counterReducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'RESET':
      return { count: 0 };
    default:
      return state;
  }
};

function CounterReducer() {
  // Bước 3: Khai báo hook useReducer truyền vào counterReducer và giá trị initialState là { count: 0 }
  // useReducer trả về mảng gồm [state, dispatch]
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  // Bước 4: Render giao diện hiển thị số đếm và các nút gửi action tương ứng
  return (
    <div className="exercise-box">
      <h2>1. Simple Counter (useReducer)</h2>
      <p style={{ fontSize: '20px' }}>
        Current Count: <strong>{state.count}</strong>
      </p>

      {/* Các nút gọi dispatch với action object tương ứng */}
      <div>
        <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
        <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
        <button className="btn-secondary" onClick={() => dispatch({ type: 'RESET' })}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default CounterReducer;
