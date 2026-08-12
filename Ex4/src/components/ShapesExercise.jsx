import React from 'react';

// Base class Shape (Section 7)
class Shape {
  constructor(color = "red") {
    this.color = color;
  }

  getArea() {
    return 0;
  }

  toString() {
    return `Shape [color=${this.color}]`;
  }
}

// Subclass Rectangle
class Rectangle extends Shape {
  constructor(color, length, width) {
    super(color);
    this.length = length;
    this.width = width;
  }

  getArea() {
    return this.length * this.width;
  }

  toString() {
    return `Rectangle [length=${this.length}, width=${this.width}, ${super.toString()}]`;
  }
}

// Subclass Triangle
class Triangle extends Shape {
  constructor(color, base, height) {
    super(color);
    this.base = base;
    this.height = height;
  }

  getArea() {
    return 0.5 * this.base * this.height;
  }

  toString() {
    return `Triangle [base=${this.base}, height=${this.height}, ${super.toString()}]`;
  }
}

function ShapesExercise() {
  const rect = new Rectangle("blue", 10, 5);
  const tri = new Triangle("green", 8, 4);

  return (
    <div style={{ padding: '20px', border: '1px solid #e0e0e0', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#ffffff' }}>
      <h3 style={{ borderBottom: '2px solid #fd7e14', paddingBottom: '8px', marginTop: 0 }}>
        ES6 Classes (Shape, Rectangle, Triangle)
      </h3>

      <div style={{ marginBottom: '15px' }}>
        <h5 style={{ color: '#0d6efd', margin: '0 0 5px 0' }}>Rectangle Instance</h5>
        <p style={{ margin: '2px 0' }}><strong>toString():</strong> <code>{rect.toString()}</code></p>
        <p style={{ margin: '2px 0' }}><strong>Area (length=10, width=5):</strong> <strong style={{ color: '#198754' }}>{rect.getArea()}</strong></p>
      </div>

      <div>
        <h5 style={{ color: '#198754', margin: '0 0 5px 0' }}>Triangle Instance</h5>
        <p style={{ margin: '2px 0' }}><strong>toString():</strong> <code>{tri.toString()}</code></p>
        <p style={{ margin: '2px 0' }}><strong>Area (base=8, height=4):</strong> <strong style={{ color: '#198754' }}>{tri.getArea()}</strong></p>
      </div>
    </div>
  );
}

export default ShapesExercise;
