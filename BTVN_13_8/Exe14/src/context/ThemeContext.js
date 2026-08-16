// Bước 1: Import createContext, useState và useContext từ React
import React, { createContext, useState, useContext } from 'react';

// Bước 2: Định nghĩa đối tượng themes theo đúng yêu cầu đề bài
export const themes = {
  light: {
    foreground: "#000000",
    background: "#eeeeee"
  },
  dark: {
    foreground: "#ffffff",
    background: "#61dafb"
  }
};

// Bước 3: Tạo ThemeContext bằng createContext()
export const ThemeContext = createContext();

// Bước 4: Tạo ThemeProvider component chứa state và hàm toggle
export const ThemeProvider = ({ children }) => {
  // State quản lý chế độ hiện tại ('light' hoặc 'dark')
  const [currentTheme, setCurrentTheme] = useState('light');

  // Hàm chuyển đổi giữa light và dark theme
  const toggleTheme = () => {
    setCurrentTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Lấy đối tượng theme tương ứng với currentTheme
  const theme = themes[currentTheme];

  return (
    // Truyền state theme, currentTheme và hàm toggleTheme xuống cho các component con thông qua Provider
    <ThemeContext.Provider value={{ theme, currentTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Bước 5: Custom hook useTheme để tiện tiêu thụ context trong các component
export const useTheme = () => {
  return useContext(ThemeContext);
};
