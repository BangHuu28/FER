import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Card, Button, Badge } from 'react-bootstrap';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCourseDetail = async () => {
            try {
                const response = await axios.get(`http://localhost:9999/courses/${id}`);
                setCourse(response.data);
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
    if (error) return <Container className="py-4"><div className="alert alert-danger">{error}</div><Button onClick={() => navigate('/')}>Back to list</Button></Container>;
    if (!course) return <Container className="py-4"><p>Course not found.</p></Container>;

    return (
        <Container className="py-4">
            <Button variant="outline-secondary" className="mb-4" onClick={() => navigate('/')}>
                &larr; Back to Courses
            </Button>

            <Card className="shadow-sm">
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <h3 className="mb-0 text-primary">{course.code}</h3>
                    <Badge bg={course.category === 'TECH' ? 'info' : 'secondary'}>{course.category}</Badge>
                </Card.Header>
                <Card.Body>
                    <Card.Title className="fs-4">{course.nameEn}</Card.Title>
                    <Card.Subtitle className="mb-3 text-muted">{course.nameVi}</Card.Subtitle>

                    <p><strong>Semester:</strong> {course.semester}</p>
                    <p><strong>Badge:</strong> {course.badge}</p>

                    <h5 className="mt-4">Classes</h5>
                    {course.classes && course.classes.length > 0 ? (
                        <ul>
                            {course.classes.map((cls, idx) => (
                                <li key={idx}>
                                    <strong>{cls.name}</strong> - Status: <Badge bg={cls.status === 'active' ? 'success' : 'secondary'}>{cls.status}</Badge>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-muted">No classes listed.</p>
                    )}
                </Card.Body>
            </Card>
        </Container>
    );
};

export default CourseDetail;
