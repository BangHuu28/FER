
import React from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';
import logo from '../data/Images/logo.jpg';

const Header = ({ cartCount = 0 }) => {
    return (
        <Navbar bg="light" expand="lg" className="border-bottom ">
            <Container fluid className="px-5">
                {/* Left*/}
                <Navbar.Brand href="#home">
                    <img
                        src={logo}
                        alt="Logo"
                        height="60"
                        className="d-inline-block align-top"
                    />
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbar-nav" />
                <Navbar.Collapse id="navbar-nav">
                    {/* Center*/}
                    <Nav className="mx-auto">
                        <Nav.Link href="#home" className="px-3">Home</Nav.Link>
                        <Nav.Link href="#products" className="px-3">Products</Nav.Link>
                        <Nav.Link href="#men" className="px-3">Men</Nav.Link>
                        <Nav.Link href="#women" className="px-3">Women</Nav.Link>
                        <Nav.Link href="#contact" className="px-3">Contact</Nav.Link>
                    </Nav>

                    {/* Right*/}
                    <Nav>
                        <Nav.Link href="#cart" className="align-items-center fs-4">
                            <FaShoppingCart />
                            <Badge bg="danger">
                                {cartCount}
                            </Badge>
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;



