import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';


const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Vui lòng nhập đầy đủ thông tin!');
            return;
        }

        try {
            const response = await axios.get('http://localhost:9000/accounts');
            const accounts = response.data;

            const user = accounts.find(
                (acc) => acc.email.trim().toLowerCase() === email.trim().toLowerCase() && acc.password === password
            );

            if (!user) {
                setError('Email hoặc mật khẩu không đúng!');
                return;
            }

            if (user.status && user.status.toLowerCase() === 'inactive') {
                setError('Tài khoản đã bị khóa');
                return;
            }

            // Save user session to localStorage
            localStorage.setItem('user', JSON.stringify(user));
            navigate('/subjects');
        } catch (err) {
            console.error('Error during authentication:', err);
            setError('Không thể kết nối đến máy chủ API!');
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <Card style={{ width: '400px' }} className="shadow-sm">
                <Card.Header as="h4" className="text-center">
                    Sign In
                </Card.Header>
                <Card.Body>
                    {error && (
                        <Alert variant="danger" className="text-danger">
                            {error}
                        </Alert>
                    )}
                    <Form onSubmit={handleLogin}>
                        <Form.Group className="mb-3" controlId="formEmail">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="email of student or lecture"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formPassword">
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </Form.Group>

                        <Button variant="primary" type="submit" className="w-100">
                            Login
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default Login;



