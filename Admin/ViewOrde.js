import React, { useEffect, useState } from "react";
import './Admin.css';


const OrderViewList = () => {
    const [orders , setOrders] = useState([]);
      useEffect(() => {
        fetch('http://localhost:5001/bookings')
          .then(res => res.json())
          .then(data => setOrders(data))
          .catch(err => console.error("Failed to fetch products:", err));
      }, []);


  return (
    <div className="order-view-container">
      <h2>Order List</h2>
      {orders && orders.length > 0 ? (
        <table className="order-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Email</th>
              <th>phone</th>
              <th>Item</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr key={order._id}>
                <td>{index + 1}</td>
                <td>{order._id}</td>
                <td> {order.customer_name}</td>
                <td>{order.customer_email}</td>
                <td>{order.customer_phone}</td>
                <td>{order.event_name}</td>
                <td>${order.event_price}</td>
                <td>status </td> 
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No orders available.</p>
      )}
    </div>
  );
};

export default OrderViewList;
