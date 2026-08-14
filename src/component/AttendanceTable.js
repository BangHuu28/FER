import React from 'react';
import { Table, Badge, Button } from 'react-bootstrap';

function AttendanceTable({ attendances, onToggleStatus, onDeleteRecord, darkMode }) {
  const formatDate = (dateString) => {
    try {
      const dateObj = new Date(dateString);
      if (isNaN(dateObj.getTime())) return dateString;
      const day = dateObj.getDate();
      const month = dateObj.getMonth() + 1;
      const year = dateObj.getFullYear();
      return `${day}/${month}/${year}`;
    } catch (e) {
      return dateString;
    }
  };

 

  return (
    <div className="table-responsive">
      <Table
        
        hover
        bordered
        variant={darkMode ? 'dark' : 'light'}
        className="align-middle"
      >
        <thead>
          <tr>
            <th style={{ width: '60px' }}>STT</th>
            <th>Mã Lớp</th>
            <th>Tên Sinh Viên</th>
            <th>Ngày</th>
            <th className="text-center">Trạng Thái</th>
            <th className="text-center" style={{ width: '100px' }}>
              Thao Tác
            </th>
          </tr>
        </thead>
        <tbody>
          {attendances.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center py-4 text-muted">
                Không tìm thấy bản ghi điểm danh nào
              </td>
            </tr>
          ) : (
            attendances.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.classId}</td>
                <td className="fw-semibold">{item.name}</td>
                <td>{formatDate(item.date)}</td>
                <td className="text-center">
                  <Badge
                    bg={item.status === 'PRESENT' ? 'success' : 'danger'}
                    style={{ cursor: 'pointer', padding: '8px 12px', fontSize: '0.85rem' }}
                    onClick={() => onToggleStatus(item.id)}
                  >
                    {item.status}
                  </Badge>
                </td>
                <td className="text-center">
                  <Button
                    variant="outline-secondary"
                    size="sm"                   
                  >
                    Xóa
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
}

export default AttendanceTable;
