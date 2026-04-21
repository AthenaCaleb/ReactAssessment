import React from "react";
import { useParams, Link } from "react-router-dom";
import { useOrder } from "../context/Ordercontext.jsx";

const OrderDetail = () => {
  const { id } = useParams();
  const { orders } = useOrder();
  const order = orders.find(o => o.orderId === id);

  if (!order) return <p>Order not found.</p>;

  return (
    <div className="app-container">
      <h1>Order Details</h1>
      <p><strong>Order ID:</strong> {order.orderId}</p>
      <p><strong>Customer:</strong> {order.customerName}</p>
      <p><strong>Restaurant:</strong> {order.restaurant}</p>
      <p><strong>Total Amount:</strong> ${order.totalAmount}</p>
      <p><strong>Status:</strong> {order.status}</p>
      <p><strong>Delivery Time:</strong> {order.deliveryTime}</p>
      <p><strong>Rating:</strong> {order.rating}</p>
      <h2>Items:</h2>
      <ul>
        {order.items.map((item, index) => (
          <li key={index}>
            {item.name} - ${item.price} x {item.quantity}
          </li>
        ))}
      </ul>
      <Link to="/orders">Back to Orders</Link>
    </div>
  );
};

export default OrderDetail;
