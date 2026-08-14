import React from 'react';
import { Row, Col, Form, Button } from 'react-bootstrap';

function FilterBar({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onResetFilters,
  darkMode,
}) {
  return (
    <Row className="g-2 mb-3 align-items-center">
      <Col md={4} sm={6}>
        <Form.Control
          type="text"
          placeholder="Tìm kiếm theo tên sinh viên..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className={darkMode ? 'bg-dark text-light border-secondary' : ''}
        />
      </Col>
      <Col md={3} sm={4}>
        <Form.Select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          className={darkMode ? 'bg-dark text-light border-secondary' : ''}
        >
          <option value="ALL">Tất cả trạng thái</option>
          <option value="PRESENT">Có mặt (PRESENT)</option>
          <option value="ABSENT">Vắng mặt (ABSENT)</option>
        </Form.Select>
      </Col>
      <Col md={2} sm={2}>
        <Button variant="secondary" onClick={onResetFilters}>
          Reset Bộ Lọc
        </Button>
      </Col>
    </Row>
  );
}

export default FilterBar;
