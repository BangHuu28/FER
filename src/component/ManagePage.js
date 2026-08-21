import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Table, Button } from 'react-bootstrap';

// Header and statistics 
// display a clear title including subject code
// display the totla curent number of question
// Include a "+Thêm câu hỏi mới" button(green) to open the add question modal and a "Quay lại danh sách môn" button to return to the /subjects page
// question table : list question sequentially by number(#), Nội dung câu hỏi(question content), các đáp án(Options), and Đáp án đúng(black text), Hành động colum(Action) contains 2 button: Sửa(blue) and Xóa(red)

const ManagePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [questions, setQuestions] = useState([]);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            navigate('/login');
            return;
        }
        try {
            setUser(JSON.parse(storedUser));
        } catch (e) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            try {
                const response = await axios.get(`http://localhost:9000/questions?subjectId=${id}`);
                setQuestions(response.data);
            } catch (err) {
                console.error('Error fetching questions:', err);
            }
        };

        fetchData();
    }, [id, navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <Container className="mt-4">
            {/* Header and User Information */}
            <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-light rounded border">
                <h5 className="mb-0">
                    Hello {user?.email}({user?.role})
                </h5>
                <Button variant="danger" onClick={handleLogout}>
                    Logout
                </Button>
            </div>

            {/* Header and Statistics */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h2>Quản lý câu hỏi - Môn: {id}</h2>
                    <p className="text-muted mb-0">
                        Tổng số câu hỏi hiện tại: <strong>{questions.length}</strong>
                    </p>
                </div>
                <div>
                    <Button variant="success" className="me-2">
                        +Thêm câu hỏi mới
                    </Button>
                    <Button variant="secondary" onClick={() => navigate('/subjects')}>
                        Quay lại danh sách môn
                    </Button>
                </div>
            </div>

            {/* Question Table */}
            <Table bordered hover responsive className="mt-3">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nội dung câu hỏi</th>
                        <th>Các đáp án</th>
                        <th>Đáp án đúng</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {questions.length > 0 ? (
                        questions.map((q, index) => (
                            <tr key={q.id || index}>
                                <td>{index + 1}</td>
                                <td>{q.content}</td>
                                <td>
                                    {Array.isArray(q.options) ? q.options.join(', ') : q.options}
                                </td>
                                <td>
                                    <span style={{ color: '#000000', fontWeight: 'bold' }}>
                                        {q.correctAnswer}
                                    </span>
                                </td>
                                <td>
                                    <Button variant="primary" size="sm" className="me-2">
                                        Sửa
                                    </Button>
                                    <Button variant="danger" size="sm">
                                        Xóa
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center">
                                Chưa có câu hỏi nào cho môn học này.
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
        </Container>
    );
};

export default ManagePage;

