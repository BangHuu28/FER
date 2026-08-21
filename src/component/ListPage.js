import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Row, Col, Form, Table, Button, Modal } from 'react-bootstrap';


const ListPage = () => {
    const [user, setUser] = useState(null);
    const [subjects, setSubjects] = useState([]);
    const [questions, setQuestions] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedSubject, setSelectedSubject] = useState(null);

    const navigate = useNavigate();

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
                const [subjectsRes, questionsRes] = await Promise.all([
                    axios.get('http://localhost:9000/subjects'),
                    axios.get('http://localhost:9000/questions')
                ]);
                setSubjects(subjectsRes.data);
                setQuestions(questionsRes.data);
            } catch (err) {
                console.error('Error fetching data:', err);
            }
        };

        fetchData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    const getQuestionCount = (subjectId) => {
        return questions.filter((q) => q.subjectId === subjectId).length;
    };

    const filteredSubjects = subjects.filter((subject) => {
        const term = searchTerm.trim().toLowerCase();
        return (
            subject.id.toLowerCase().includes(term) ||
            subject.name.toLowerCase().includes(term)
        );
    });

    const handleOpenInfoModal = (subject) => {
        setSelectedSubject(subject);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedSubject(null);
    };

    return (
        <Container className="mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-light ">
                <h5 className="mb-0">
                    Hello {user?.email}({user?.role})
                </h5>
                <Button variant="danger" onClick={handleLogout}>
                    Logout
                </Button>
            </div>

            {/* Search and Filter */}
            <Row className="mb-3">
                <Col md={6}>
                    <Form.Control
                        type="text"
                        placeholder="Search by Code or Name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </Col>
            </Row>

            {/* Subject Table */}
            <Table bordered hover responsive>
                <thead>
                    <tr>
                        <th>Mã môn</th>
                        <th>Tên môn học</th>
                        <th>Số lượng câu hỏi</th>
                        <th>Công cụ</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredSubjects.length > 0 ? (
                        filteredSubjects.map((subject) => (
                            <tr key={subject.id}>
                                <td>{subject.id}</td>
                                <td>{subject.name}</td>
                                <td>{getQuestionCount(subject.id)}</td>
                                <td>
                                    <Button
                                        variant="primary"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => navigate(`/questions/${subject.id}`)}
                                    >
                                        Truy cập bộ câu hỏi
                                    </Button>
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => handleOpenInfoModal(subject)}
                                    >
                                        Thông tin
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4" className="text-center">
                                Không tìm thấy môn học nào
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>

            {/* Info Modal */}
            <Modal show={showModal} onHide={handleCloseModal}>
                <Modal.Header closeButton>
                    <Modal.Title>Thông tin môn học</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedSubject && (
                        <div>
                            <p><strong>Mã môn:</strong> {selectedSubject.id}</p>
                            <p><strong>Tên môn học:</strong> {selectedSubject.name}</p>
                            <p><strong>Số lượng câu hỏi:</strong> {getQuestionCount(selectedSubject.id)}</p>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleCloseModal}>
                        Đóng
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};

export default ListPage;

