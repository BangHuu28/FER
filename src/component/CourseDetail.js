import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Card, Button, Badge, Nav } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

// hiển thị chi tiết thông tin về a course , its classe, slot list 
const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [selectedClassIndex, setSelectedClassIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCourseDetail = async () => {
            setLoading(true);
            setError('');
            try {
                const response = await axios.get(`http://localhost:9000/courses/${id}`);
                setCourse(response.data);

                if (response.data.classes && response.data.classes.length > 0) {
                    const activeIndex = response.data.classes.findIndex(c => c.status === 'active');
                    setSelectedClassIndex(activeIndex !== -1 ? activeIndex : 0);
                }
            } catch (err) {
                console.error('Error fetching course detail:', err);
                setError('Could not load course details.');
            } finally {
                setLoading(false);
            }
        };

        fetchCourseDetail();
    }, [id]);

    if (loading) return <Container className="py-4"><p>Loading details...</p></Container>;
    if (error || !course) return (
        <Container className="py-4">
            <div className="alert alert-danger">{error || 'Course not found'}</div>
            <Button variant="secondary" onClick={() => navigate('/course')}>Back to Courses</Button>
        </Container>
    );

    const selectedClass = course.classes && course.classes[selectedClassIndex];

    return (
        <Container className="py-4">
            <Button
                variant="outline-secondary"
                size="sm"
                className="mb-3"
                onClick={() => navigate('/course')}
            >
                &larr; Back to Courses
            </Button>

            {/* Header section matching exact format: Course En Name _ Course Vi Name & Code · Class Name */}
            <div className="mb-4">
                <h3 className="fw-bold">
                    {course.nameEn}_{course.nameVi}
                </h3>
                <div className="fs-6">
                    <span className="text-primary fw-bold me-1">{course.code}</span>
                    {selectedClass && <span className="text-secondary">· {selectedClass.name}</span>}
                </div>
            </div>

            {/* Classes list */}
            <div className="mb-4">
                <h5 className="fw-bold mb-3">Classes</h5>
                {course.classes && course.classes.length > 0 ? (
                    <Nav variant="pills" activeKey={selectedClassIndex} className="gap-2 mb-3">
                        {course.classes.map((cls, index) => (
                            <Nav.Item key={cls.classId || index}>
                                <Nav.Link
                                    eventKey={index}
                                    onClick={() => setSelectedClassIndex(index)}
                                    className="d-flex align-items-center gap-2 border"
                                >
                                    <span>{cls.name}</span>
                                    <Badge bg={cls.status === 'active' ? 'success' : 'secondary'} pill>
                                        {cls.status}
                                    </Badge>
                                </Nav.Link>
                            </Nav.Item>
                        ))}
                    </Nav>
                ) : (
                    <p className="text-muted">No classes listed.</p>
                )}
            </div>

            {/* Slot list */}
            <div>
                <h5 className="fw-bold mb-3">
                    Slots List {selectedClass ? `(${selectedClass.name})` : ''}
                </h5>

                {selectedClass && selectedClass.slots && selectedClass.slots.length > 0 ? (
                    <div className="d-flex flex-column gap-3">
                        {selectedClass.slots.map((slot) => (
                            <Card key={slot.slotNumber} className="shadow-sm border">
                                <Card.Body>
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <span className="badge bg-primary fs-6">
                                            Slot {slot.slotNumber}
                                        </span>
                                        <span className="text-muted small">
                                            {slot.date} ({slot.time})
                                        </span>
                                    </div>
                                    <Card.Title className="fs-5 text-dark fw-semibold">
                                        {slot.title}
                                    </Card.Title>

                                    {/* Questions */}
                                    {slot.questions && slot.questions.length > 0 && (
                                        <div className="mt-2">
                                            <strong className="text-secondary small">Questions:</strong>
                                            <ul className="mb-0 small text-muted">
                                                {slot.questions.map((q, qIdx) => (
                                                    <li key={qIdx}>{q}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Assignments */}
                                    {slot.assignments && slot.assignments.length > 0 && (
                                        <div className="mt-2">
                                            <strong className="text-secondary small">Assignments:</strong>
                                            <ul className="mb-0 small text-muted">
                                                {slot.assignments.map((a, aIdx) => (
                                                    <li key={aIdx}>{a}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {/* Content */}
                                    {slot.content && (
                                        <div className="mt-2 text-muted small">
                                            <strong>Content:</strong> {slot.content}
                                        </div>
                                    )}
                                </Card.Body>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="alert alert-light text-center py-4 border">
                        No slots available for this class.
                    </div>
                )}
            </div>
        </Container>
    );
};

export default CourseDetail;