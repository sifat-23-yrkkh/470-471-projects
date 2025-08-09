import React, { useEffect, useRef, useState } from 'react';
import { Container, Row, Col, ListGroup, Image, Badge, Button } from 'react-bootstrap';
import auth from '../../Firebase/Firebase.init';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Invoice from '../Invoice/Invoice';


const Mybookings = () => {
  const [bookings, setBookings] = useState([]);
  const invoiceRef = useRef(); // Used for rendering hidden invoice

  const [selectedBooking, setSelectedBooking] = useState(null); // Currently selected booking

  const user = auth.currentUser;
  const userEmail = user?.email;

  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost:5001/bookings?email=${userEmail}`)
      .then(res => res.json())
      .then(data => setBookings(data))
      .catch(err => {
        console.error("Error fetching bookings:", err);
      });
  });

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      fetch(`http://localhost:5001/bookings/${id}`, {
        method: 'DELETE',
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            alert("Booking cancelled.");
            setBookings(prev => prev.filter(item => item._id !== id));
          } else {
            alert("Failed to cancel.");
          }
        })
        .catch(err => {
          console.error("Error deleting booking:", err);
        });
    }
  };

  const calculateSubtotal = (item) => {
    const price = parseFloat(item.event_price);
    const discount = parseFloat(item.event_discount);
    const discountedPrice = price - (price * discount) / 100;
    return discountedPrice * item.quantity;
  };

  const calculateGrandTotal = () => {
    return bookings.reduce((total, item) => total + calculateSubtotal(item), 0);
  };

const handleDownloadInvoice = async (booking) => {
  setSelectedBooking(booking);

  setTimeout(async () => {
    const node = invoiceRef.current;
    if (!node) {
      console.error("Invoice DOM not found.");
      return;
    }

    try {
      const canvas = await html2canvas(node, { useCORS: true, scale: 2 });

      const imgData = canvas.toDataURL('image/png');

      console.log("Image Data:", imgData.slice(0, 50)); // debug: should start with 'data:image/png;base64,'

      const mimeMatch = imgData.match(/^data:image\/(png|jpeg);base64,/);
      const imageFormat = mimeMatch ? mimeMatch[1].toUpperCase() : 'PNG';

      const pdf = new jsPDF();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, imageFormat, 0, 0, pdfWidth, pdfHeight);
      pdf.save(`invoice-${booking._id}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("Invoice download failed. Try again.");
    }
  }, 100); // delay ensures render
};



  return (
    <Container className="mt-4">
      <h3 className="mb-3">📄 My Confirmed Bookings</h3>

      <ListGroup style={{ marginBottom: "50px" }}>
        {bookings.map((item) => (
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
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleCancel(item._id)}
                  >
                    Cancel Booking
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleDownloadInvoice(item)}
                  >
                    Download Invoice
                  </Button>
                </div>
              </Col>
              <Col md={4} className="text-end d-flex flex-column justify-content-center align-items-end">
                <strong className="mb-2">
                  Subtotal: ৳{calculateSubtotal(item).toFixed(2)}
                </strong>
              </Col>
            </Row>
          </ListGroup.Item>
        ))}
      </ListGroup>

      <Row>
        <Col className="text-end">
          <h4>💰 Grand Total: ৳{calculateGrandTotal().toFixed(2)}</h4>
        </Col>
      </Row>

      {/* Hidden Invoice Render Target */}
      <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
        {selectedBooking && <Invoice ref={invoiceRef} booking={selectedBooking} />}
      </div>

    </Container>
  );
};

export default Mybookings;
