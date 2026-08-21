import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


// Header and user infomation
// display a banner welcome mesage at top : Hello [Email]([Role]) 
// The top right corner feature a red Logout button clear the user sesion and redircet back to /login page

// Search and filter
// search input firld allow user to quickly ffilter subject by Code(id) or Name(name)

// Subject Table 
// display a table containing colums: Mã môn(), Tên môn học(), Số lượng câu hỏi (Question count automatical calclulate base on the actual number of question in question array  of database.json)
// - the tools column include: + Truy cập bộ câu hỏi button(blue) : redirects the user to the question managemnet page at /questions/:id
//                               + Thông tin button(gray)