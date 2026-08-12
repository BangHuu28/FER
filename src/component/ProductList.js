import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';

import nam1 from '../data/Images/nam1.jpg';
import nam2 from '../data/Images/nam2.jpg';
import nam3 from '../data/Images/nam3.jpg';
import nu1 from '../data/Images/Nu1.jpg';
import nu2 from '../data/Images/Nu2.jpg';
import nu3 from '../data/Images/Nu3.jpg';

const products = [
    {
        id: 1,
        name: "Áo Sơ Mi Nam Oxford Premium",
        price: 199000,
        formattedPrice: "199.000đ",
        image: nam1,
        status: "Hàng mới",
        badgeVariant: "info",
        inStock: true
    },
    {
        id: 2,
        name: "Áo Polo Nam Modern Fit",
        price: 249000,
        formattedPrice: "249.000đ",
        image: nam2,
        status: "Còn hàng",
        badgeVariant: "success",
        inStock: true
    },
    {
        id: 3,
        name: "Áo Khoác Nam Casual Style",
        price: 499000,
        formattedPrice: "499.000đ",
        image: nam3,
        status: "Giảm giá",
        badgeVariant: "danger",
        inStock: true
    },
    {
        id: 4,
        name: "Đầm Nữ Elegant Summer",
        price: 350000,
        formattedPrice: "350.000đ",
        image: nu1,
        status: "Hàng hot",
        badgeVariant: "warning",
        inStock: true
    },
    {
        id: 5,
        name: "Áo Kiểu Nữ Silk Fashion",
        price: 299000,
        formattedPrice: "299.000đ",
        image: nu2,
        status: "Còn hàng",
        badgeVariant: "success",
        inStock: true
    },
    {
        id: 6,
        name: "Váy Dạo Phố Nữ Floral",
        price: 420000,
        formattedPrice: "420.000đ",
        image: nu3,
        status: "Hết hàng",
        badgeVariant: "secondary",
        inStock: false
    }
];

const ProductList = ({ onAddToCart }) => {
    return (
        <Container className="my-5" id="products">
            <div className="text-center mb-4">
                <h2 className="fw-bold text-dark">Danh Sách Sản Phẩm</h2>
                <p className="text-muted">Các sản phẩm thời trang nổi bật dành cho bạn</p>
            </div>
            <Row className="g-4">
                {products.map((product) => (
                    <Col key={product.id} xs={12} sm={6} md={4}>
                        <ProductCard product={product} onAddToCart={onAddToCart} />
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default ProductList;