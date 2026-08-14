import React from 'react';
import { Button } from 'react-bootstrap';
import { BsMoonStarsFill, BsSunFill } from 'react-icons/bs';

function Header({ darkMode, onToggleDarkMode }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4 pt-3 pb-2 border-bottom">
      <h2 className="mb-0 fw-bold">Hệ Thống Quản Lý Điểm Danh Lớp Học</h2>
      <Button
        variant={darkMode ? 'outline-light' : 'outline-dark'}
        onClick={onToggleDarkMode}
      >
        {darkMode ? <BsSunFill className="me-1" /> : <BsMoonStarsFill className="me-1" />}
        {darkMode ? ' Chế độ Sáng' : ' Chế độ Tối'}
      </Button>
    </div>
  );
}

export default Header;
