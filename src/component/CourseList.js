import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Row, Col, Card, Form, Button, Nav, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';


const CourseList = () => {
    const navigate = useNavigate();

    // State management     
    const [courses, setCourses] = useState([]);
    const [activeTab, setActiveTab] = useState('Courses');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSemester, setSelectedSemester] = useState('All');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const tabs = ['Courses', 'Project', 'Review', 'Title Confirmation', 'Reference'];

    // Fetch courses from json-server API
    const fetchCourses = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get('http://localhost:9000/courses');
            setCourses(response.data);
        } catch (err) {
            console.error('Error fetching courses:', err);
            setError('Failed to fetch data from API (http://localhost:9000/courses). Make sure json-server is running.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    // Extract unique semesters for dropdown
    const semesters = ['All', ...Array.from(new Set(courses.map((c) => c.semester).filter(Boolean)))];

    // Filter courses based on selected semester and search query (course code or course name)
    const filteredCourses = courses.filter((course) => {
        const matchesSemester = selectedSemester === 'All' || course.semester === selectedSemester;

        const query = searchTerm.toLowerCase().trim();
        const matchesSearch =
            query === '' ||
            (course.code && course.code.toLowerCase().includes(query)) ||
            (course.nameEn && course.nameEn.toLowerCase().includes(query)) ||
            (course.nameVi && course.nameVi.toLowerCase().includes(query));

        return matchesSemester && matchesSearch;
    });

    return (
        <Container className="py-4">
            {/* 1. Header */}
            <Nav
                variant="tabs"
                activeKey={activeTab}
                onSelect={(selectedKey) => setActiveTab(selectedKey)}
                className="mb-4"
            >
                {tabs.map((tab) => (
                    <Nav.Item key={tab}>
                        <Nav.Link eventKey={tab}>{tab}</Nav.Link>
                    </Nav.Item>
                ))}
            </Nav>

            {/* Content display based on active tab */}
            {activeTab !== 'Courses' ? (
                <div className="p-4 bg-light border rounded">
                    <h3>{activeTab}</h3>
                    <p>Content for {activeTab} tab.</p>
                </div>
            ) : (
                <>
                    <div className="mb-4">
                        <h5 className="text-muted mb-1">Welcome back, Lecturer</h5>
                        <h2 className="fw-bold">My Courses</h2>


                        <Row className="align-items-center justify-content-end mb-3 g-2">
                            <Col xs={12} sm={6} md={4}>
                                <Form.Group className="d-flex align-items-center gap-2">
                                    <Form.Label className="mb-0 fw-semibold text-nowrap">Semester:</Form.Label>
                                    <Form.Select
                                        value={selectedSemester}
                                        onChange={(e) => setSelectedSemester(e.target.value)}
                                    >
                                        {semesters.map((sem) => (
                                            <option key={sem} value={sem}>
                                                {sem}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col xs={12} sm={6} md="auto">
                                <Button variant="outline-primary" onClick={fetchCourses} disabled={loading}>
                                    {loading ? 'Refreshing...' : 'Refresh'}
                                </Button>
                            </Col>
                        </Row>
                    </div>
                    {/* 2. Search & filter */}
                    <Row className="mb-3 align-items-center g-2">
                        <Col xs={12} md={6}>
                            <Form.Control
                                type="text"
                                placeholder="Search course by code or name..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </Col>
                        <Col xs={12} md={6} className="text-md-end">
                            <span className="fw-semibold text-secondary">
                                Total found courses: <Badge bg="black">{filteredCourses.length}</Badge>
                            </span>
                        </Col>
                    </Row>

                    {error && <div className="alert alert-danger mb-3">{error}</div>}

                    {/* 3. Course Card */}
                    <Row className="g-4">
                        {filteredCourses.map((course) => (
                            <Col key={course.id} xs={12} sm={6} md={4}>
                                <Card
                                    className=" course-card"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => navigate(`/detail/${course.id}`)}
                                >
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-center mb-4">

                                            <Badge>
                                                {course.badge}
                                            </Badge>
                                            <Badge bg={course.category === 'TECH' ? 'info' : 'secondary'}>
                                                {course.category}
                                            </Badge>
                                        </div>
                                        <Card.Title className="mb-0 fw-bold">{course.code}</Card.Title>
                                        <Card.Subtitle className="mb-2 text-dark ">{course.nameEn}</Card.Subtitle>
                                        <Card.Text className="text-muted small">{course.nameVi}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                        {filteredCourses.length === 0 && !loading && (
                            <Col xs={12}>
                                <div className="text-center py-4 text-muted border rounded">
                                    No courses found matching your criteria.
                                </div>
                            </Col>
                        )}
                    </Row>
                </>
            )}
        </Container>
    );
};

export default CourseList;
