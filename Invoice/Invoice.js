import React, { forwardRef } from 'react';

const Invoice = forwardRef(({ booking }, ref) => {
  const price = parseFloat(booking.event_price);
  const discount = parseFloat(booking.event_discount);
  const discountedPrice = price - (price * discount) / 100;
  const subtotal = discountedPrice * booking.quantity;

  return (
    <div ref={ref} style={{ padding: 20, fontFamily: 'Arial' }}>
      <h2>🎟️ Booking Invoice</h2>
      <hr />
      <p><strong>Event:</strong> {booking.event_name}</p>
      <p><strong>Customer:</strong> {booking.customer_name}</p>
      <p><strong>Email:</strong> {booking.customer_email}</p>
      <p><strong>Phone:</strong> {booking.customer_phone}</p>
      <p><strong>Booking Date:</strong> {booking.customer_date}</p>
      <p><strong>Quantity:</strong> {booking.quantity}</p>
      <p><strong>Discount:</strong> {booking.event_discount}%</p>
      <p><strong>Subtotal:</strong> ৳{subtotal.toFixed(2)}</p>
      <p><strong>Bank name:</strong> Amar bank </p>
      <p><strong>Bank Account Number:</strong> 122401901271720973</p>

      <hr />
      <p><strong>Total:</strong> ৳{subtotal.toFixed(2)}</p>
    </div>
  );
});

export default Invoice;
