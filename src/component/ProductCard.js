import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

const ProductCard = ({ product, onAddToCart }) => {
    const { name, price, formattedPrice, image, status, badgeVariant, inStock } = product;

    return (
        <Card className="h-100 shadow-sm border-0 rounded-3 overflow-hidden product-card">
            <div style={{ position: 'relative' }}>
                <Card.Img
                    variant="top"
                    src={image}
                    alt={name}
                    style={{ height: '260px', objectFit: 'cover' }}
                />
                <Badge
                    bg={badgeVariant || 'secondary'}
                    style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        fontSize: '0.85rem',
                        padding: '6px 12px'
                    }}
                >
                    {status}
                </Badge>
            </div>
            <Card.Body className="d-flex flex-column justify-content-between p-3">
                <div>
                    <Card.Title className="fs-6 fw-bold mb-2 text-dark text-truncate">
                        {name}
                    </Card.Title>
                    <Card.Text className="text-primary fw-bold fs-5 mb-3">
                        {formattedPrice || `${price.toLocaleString('vi-VN')}đ`}
                    </Card.Text>
                </div>
                {inStock ? (
                    <Button
                        variant="primary"
                        className="w-100 fw-semibold"
                        onClick={() => onAddToCart && onAddToCart(product)}
                    >
                        Add to cart
                    </Button>
                ) : (
                    <Button
                        variant="secondary"
                        disabled
                        className="w-100 fw-semibold"
                    >
                        Out of Stock
                    </Button>
                )}
            </Card.Body>
        </Card>
    );
};

export default ProductCard;