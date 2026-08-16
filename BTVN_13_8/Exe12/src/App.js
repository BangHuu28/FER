// Bước 1: Import React và các component bài tập useState đã tạo
import React from 'react';
import Counter from './components/Counter';
import ControlledInput from './components/ControlledInput';
import ToggleVisibility from './components/ToggleVisibility';
import TodoList from './components/TodoList';
import ColorSwitcher from './components/ColorSwitcher';
import SearchFilter from './components/SearchFilter';
import DragAndDropList from './components/DragAndDropList';
import './App.css';

function App() {
  // Bước 2: Thần tổng hợp và render tất cả các bài tập Exe12 trong một trang giao diện duy nhất
  return (
    <div className="container">
      <h1>Exercise 12: React Hook (useState)</h1>
      <Counter />
      <ControlledInput />
      <ToggleVisibility />
      <TodoList />
      <ColorSwitcher />
      <SearchFilter />
      <DragAndDropList />
    </div>
  );
}

export default App;
