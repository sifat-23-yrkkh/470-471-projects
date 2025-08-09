import { useEffect, useState } from 'react';
import { Badge, Button,  Col, Container, Image, ListGroup, Row } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import './Formcrud.css';
const Formcrud = () => {

  const handleSubmit = e => {
    e.preventDefault();
    const form = e.target;

    const event_name = form.event_name.value;
    const event_price = form.event_price.value;
    const event_link = form.event_link.value;
    const event_ditalise = form.event_ditalise.value;
    const event_discount = form.event_discount.value;
    const event_location = form.event_location.value;
    const event_numberOfGest = form.event_numberOfGest.value;


    const event = { event_name, event_price, event_link, event_ditalise, event_discount, event_location, event_numberOfGest };
    console.log(event);

    fetch('http://localhost:5001/events', { 
      method: 'POST',
      headers: {
        "Content-Type": 'application/json',
      },
      body: JSON.stringify(event),
    })
    .then(res => res.json())
    .then(data => {
      console.log(data);
      alert("you data add Sucrssfully");
      form.reset();
      
    });
  }


  const [events, setEvents] = useState([]);

  // Fetch all events
  useEffect(() => {
    fetch('http://localhost:5001/events')
      .then(res => res.json())
      .then(data => setEvents(data))
      .catch(err => console.error("Error fetching events:", err));
  }, []);

  // Delete handler
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      fetch(`http://localhost:5001/events/${id}`, {
        method: 'DELETE',
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            alert("Event deleted.");
            setEvents(prev => prev.filter(event => event._id !== id));
          } else {
            alert("Failed to delete event.");
          }
        })
        .catch(err => console.error("Error deleting event:", err));
    }
  };

  return (
    <Container>
      <div>
        <h1>Add events</h1>
      </div>
      <Form onSubmit={handleSubmit} className='formmidel'>

        <Form.Group className="mb-3">
          <Form.Label>Event Name</Form.Label>
          <Form.Control type="text" placeholder="event name" name='event_name' required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Event Location</Form.Label>
          <Form.Control type="text" placeholder="event Location" name='event_location' required />
        </Form.Group>


        <Form.Group className="mb-3">
          <Form.Label>Event Price</Form.Label>
          <Form.Control type="number" placeholder="price" name='event_price' required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Event img Link</Form.Label>
          <Form.Control type="text" placeholder="event link" name='event_link' required />
        </Form.Group>

        

        <Form.Group className="mb-3">
          <Form.Label>About event</Form.Label>
          <Form.Control type="text" placeholder="event details" name='event_ditalise'required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Number of Gest</Form.Label>
          <Form.Control type="number" placeholder="Numb of gest" name='event_numberOfGest' />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Discount</Form.Label>
          <Form.Control type="number" placeholder="discount" name='event_discount' />
        </Form.Group>

        <Button type="submit" variant="info">Add event</Button>
      </Form>

      <div>
               <h2>📋 All Events</h2>
      <div>
       
 <ListGroup style={{ marginBottom: "50px" }}>
        {events.map(item => (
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
                  <span>Event ID: <Badge bg="secondary">{item._id.slice(-5)}</Badge></span>
                </p>
                <div className="d-flex gap-2" style={{float: 'right', position: "relative",bottom: "64px"}}>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(item._id)}>
                    Delete Event
                  </Button>
                </div>
              </Col>
              <Col md={4} className="text-end d-flex align-items-center justify-content-end">
                <strong>
                  Discounted Price: ৳{(item.event_price - (item.event_price * item.event_discount) / 100).toFixed(2)}
                </strong>
              </Col>
            </Row>
          </ListGroup.Item>
        ))}
      </ListGroup>
      </div>
      </div>
    </Container>
  );
}

export default Formcrud;
