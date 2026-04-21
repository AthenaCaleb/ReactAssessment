import React from "react";
import { useParams, Link } from "react-router-dom";
import { useOrder } from "../context/Ordercontext.jsx";
import {
  getCustomerName,
  getItemSubtotal,
  getValidOrders,
  isFiniteNumber,
  toFiniteNumber,
} from "../utils/orderUtils.js";

const OrderDetail = () => {
  const { id } = useParams();
  const { orders, loading, error } = useOrder();
  const validOrders = getValidOrders(orders);
  const numericId = Number(id);
  const order = Number.isInteger(numericId)
    ? validOrders.find((o) => Number(o.orderId) === numericId)
    : null;

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p>{error}</p>;

  if (!order) return <p>Order not found.</p>;

  return (
    <div className="app-container">
      <h1>Order Details</h1>
      <p><strong>Order ID:</strong> {order.orderId}</p>
      <p><strong>Customer:</strong> {getCustomerName(order)}</p>
      <p><strong>Restaurant:</strong> {order.restaurant || "N/A"}</p>
      <p><strong>Total Amount:</strong> ${order.totalAmount}</p>
      <p><strong>Status:</strong> {order.status || "N/A"}</p>
      <p><strong>Delivery Time:</strong> {order.deliveryTime ?? "N/A"}</p>
      {isFiniteNumber(order.rating) ? <p><strong>Rating:</strong> {order.rating}</p> : null}
      <h2>Items:</h2>
      <ul>
        {order.items.map((item, index) => (
          <li key={index}>
            {(item?.name || "Unnamed item")} - ${toFiniteNumber(item?.price, 0)} x {toFiniteNumber(item?.quantity, 0)} = ${getItemSubtotal(item)}
          </li>
        ))}
      </ul>
      <Link to="/orders">Back to Orders</Link>
    </div>
  );
};

export default OrderDetail;
