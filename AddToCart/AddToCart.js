import React, { useState } from 'react';
import { Container, Row, Col, ListGroup, Image, Badge, Button, Form } from 'react-bootstrap';
import './AddToCart.css';
import { useNavigate } from 'react-router';
import auth from '../../Firebase/Firebase.init';

const AddToCart = ({ cart, increaseQty, decreaseQty, removeItem, clearCart }) => {
  
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    date : ''
  });
  const user = auth.currentUser;
  const customerEmail = user?.email;

  const navigate = useNavigate();

  const cartMap = new Map();
  cart.forEach(item => {
    const key = item._id;
    if (cartMap.has(key)) {
      cartMap.get(key).quantity += 1;
    } else {
      cartMap.set(key, { ...item, quantity: 1 });
    }
  });

  const cartItems = Array.from(cartMap.values());

  const calculateTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.event_price);
      const discount = parseFloat(item.event_discount);
      const discountedPrice = price - (price * discount) / 100;
      return total + discountedPrice * item.quantity;
    }, 0);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Combine each cart item with customer info
  const bookings = cartItems.map(({ _id, ...itemWithoutId }) => ({
    ...itemWithoutId,
    customer_name: customer.name,
    customer_email: customerEmail,
    customer_phone: customer.phone,
    customer_date: customer.date,
  }));


    fetch('http://localhost:5001/bookings', {
      method: 'POST',
      headers: {
        "Content-Type": 'application/json',
      },
      body: JSON.stringify(bookings),
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        if (data.insertedId || data.acknowledged) {
          alert("Booking successful!");
          clearCart();
          navigate('/my-bookings');
        }
      })
      .catch(err => {
        console.error("Booking error:", err);
        alert("Something went wrong. Please try again.");
      });
  };

  return (
    <Container className="mt-4">
      <Row className="mb-3">
        <Col><h4>🧺 Items in Cart: <Badge bg="secondary">{cart.length}</Badge></h4></Col>
        <Col className="text-end"><h5>💰 Total: ৳{calculateTotalPrice().toFixed(2)}</h5></Col>
      </Row>

      <ListGroup style={{ marginBottom: "50px" }}>
        {cartItems.map(item => (
          <ListGroup.Item key={item._id}>
            <Row>
              <Col md={2}>
                <Image src={item.event_link} thumbnail style={{ width: '100%' }} />
              </Col>
              <Col md={6}>
                <h5>{item.event_name}</h5>
                <p>
                  Price: ৳{item.event_price} <br />
                  Discount: {item.event_discount}% <br />
                  Quantity: <Badge bg="info">{item.quantity}</Badge>
                </p>
                <div className="d-flex gap-2">
                  <Button variant="success" size="sm" onClick={() => increaseQty(item._id)}>+</Button>
                  <Button variant="warning" size="sm" onClick={() => decreaseQty(item._id)}>-</Button>
                  <Button variant="danger" size="sm" onClick={() => removeItem(item._id)}>Remove</Button>
                </div>
              </Col>
              <Col md={4} className="text-end d-flex align-items-center justify-content-end">
                <strong>
                  Subtotal: ৳{(
                    (item.event_price - (item.event_price * item.event_discount) / 100) * item.quantity
                  ).toFixed(2)}
                </strong>
              </Col>
            </Row>
          </ListGroup.Item>
        ))}
      </ListGroup>

      <Form onSubmit={handleSubmit} className="mb-4 p-5">
        <h5>👤 Customer Information</h5>
        <Form.Group className="mb-3">
          <Form.Label>Customer Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter your name"
            name="name"
            value={customer.name}
            onChange={handleInputChange}
            required
          />
        </Form.Group>


        <Form.Group className="mb-3">
          <Form.Label>Customer Phone</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter your phone number"
            name="phone"
            value={customer.phone}
            onChange={handleInputChange}
            required
          />
        </Form.Group>

         <Form.Group className="mb-3">
          <Form.Label>Date </Form.Label>
          <Form.Control
            type="date"
            placeholder="select date"
            name="date"
            value={customer.date}
            onChange={handleInputChange}
            required
          />
        </Form.Group>

        <Button type="submit" variant="primary" className="confram">
          Confirm Booking
        </Button>
      </Form>
    </Container>
  );
};

export default AddToCart;
