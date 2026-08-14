import React, { useState, useReducer, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import Header from './component/Header';
import FilterBar from './component/FilterBar';
import AttendanceTable from './component/AttendanceTable';
import { initialAttendances } from './data/attendances';
import { attendanceReducer, ATTENDANCE_ACTIONS } from './reducers/attendanceReducer';
import './App.css';

function App() {
  const [attendances, dispatch] = useReducer(attendanceReducer, null, () => {
    const saved = localStorage.getItem('attendanceList');
    return saved ? JSON.parse(saved) : initialAttendances;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem('attendanceList', JSON.stringify(attendances));
  }, [attendances]);

  const filteredAttendances = attendances.filter((item) => {
    const matchesName = item.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    const matchesStatus =
      statusFilter === 'ALL' || item.status === statusFilter;
    return matchesName && matchesStatus;
  });

  const handleToggleStatus = (id) => {
    dispatch({ type: ATTENDANCE_ACTIONS.TOGGLE_STATUS, payload: id });
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setStatusFilter('ALL');
  };

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <div className={`app-container ${darkMode ? 'dark-theme' : 'light-theme'}`}>
      <Container className="py-4">
        <Header darkMode={darkMode} onToggleDarkMode={handleToggleDarkMode} />
        <FilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onResetFilters={handleResetFilters}
          darkMode={darkMode}
        />
        <AttendanceTable
          attendances={filteredAttendances}
          onToggleStatus={handleToggleStatus}
          darkMode={darkMode}
        />
      </Container>
    </div>
  );
}

export default App;