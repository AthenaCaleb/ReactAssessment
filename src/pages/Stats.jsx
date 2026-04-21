import React, { useEffect } from "react";
import { useOrder } from "../context/Ordercontext.jsx";

const Stats = () => {
  const { orders } = useOrder();

  const totalOrders = orders.length;
  const deliveredOrders = orders.filter(order => order.status === 'delivered').length;
  const cancelledOrders = orders.filter(order => order.status === 'cancelled').length;

  useEffect(() => {
    window.appState = {
      totalOrders,
      deliveredOrders,
      cancelledOrders
    };
  }, [totalOrders, deliveredOrders, cancelledOrders]);

  return (
    <div className="app-container">
      <h1>Order Statistics</h1>
      <p data-testid="total-orders">Total Orders: {totalOrders}</p>
      <p data-testid="delivered-orders">Delivered Orders: {deliveredOrders}</p>
      <p data-testid="cancelled-orders">Cancelled Orders: {cancelledOrders}</p>
    </div>
  );
};

export default Stats;
