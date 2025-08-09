import React, { useEffect, useState } from 'react';
import { Card, Col, Container, Row, Spinner } from 'react-bootstrap';

const Admin = () => {
     const [eventCount, setEventCount] = useState(null);
  const [bookingCount, setBookingCount] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5001/count/events')
      .then(res => res.json())
      .then(data => setEventCount(data.count))
      .catch(err => console.error("Error fetching event count:", err));

    fetch('http://localhost:5001/count/bookings')
      .then(res => res.json())
      .then(data => setBookingCount(data.count))
      .catch(err => console.error("Error fetching booking count:", err));
  }, []);

  return (
    <Container className="m-5">
      <h2 className="mb-4">📊 Admin Dashboard</h2>
      <Row>
        <Col md={6}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Total Events</Card.Title>
              <Card.Text style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                {eventCount !== null ? eventCount : <Spinner animation="border" size="sm" />}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="text-center shadow-sm">
            <Card.Body>
              <Card.Title>Total Bookings</Card.Title>
              <Card.Text style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                {bookingCount !== null ? bookingCount : <Spinner animation="border" size="sm" />}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Admin;