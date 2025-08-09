import React, { useEffect, useState } from 'react';
import { Card, Button, Container, Row, Col, Form, Alert } from 'react-bootstrap'; // 🟩 Added Form & Alert
import './CartView.css';

const CartView = ({ handleAddToCart }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // 🟩 Search state
  const [showMsg, setShowMsg] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5001/events')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFilteredProducts(data); // 🟩 Initialize filtered list
      })
      .catch(err => console.error("Failed to fetch products:", err));
  }, []);

  useEffect(() => {
    const filtered = products.filter(product =>
      product.event_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered); // 🟩 Update filtered list on search
  }, [searchTerm, products]);

  const handleBuy = (product) => {
    handleAddToCart(product);
    setShowMsg(true);

    if (timeoutId) clearTimeout(timeoutId);

    const newTimeout = setTimeout(() => setShowMsg(false), 2000);
    setTimeoutId(newTimeout);
  };

  return (
    <Container className="mt-5">
      <div className='shomessage'>
        {showMsg && (
          <Alert variant="success" className="text-center"> {/* 🟩 Fixed incorrect <alert> tag */}
            ✅ Product added to cart successfully!
          </Alert>
        )}
      </div>

      <h2 className="mb-4">🛒 Events</h2>

      {/* 🟩 Search Input */}
      <Form.Group className="mb-4">
        <Form.Control
          type="text"
          placeholder="Search events by name..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </Form.Group>

      <Row>
        {filteredProducts.map(product => (
          <Col md={4} sm={6} xs={12} key={product._id} className="mb-4">
            <Card>
              <Card.Img
                variant="top"
                src={product.event_link}
                alt={product.event_name}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <Card.Body>
                <Card.Title>{product.event_name}</Card.Title>
                <Card.Text>
                  <strong>Price:</strong> ৳{product.event_price}<br />
                  <strong>Discount:</strong> {product.event_discount}% <br />
                  <strong>Location:</strong> {product.event_location}<br />
                  <strong>Number of guests:</strong> {product.event_numberOfGest}<br />
                </Card.Text>
                <Card.Text style={{
                  fontSize: '0.9rem',
                  color: '#555',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {product.event_ditalise}
                </Card.Text>
                <Button variant="info" onClick={() => handleBuy(product)}>
                  Buy Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default CartView;
