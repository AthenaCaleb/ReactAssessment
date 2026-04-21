import React, { useEffect } from "react";
import { useOrder } from "../context/Ordercontext.jsx";
import { getStatusLower, getValidOrders } from "../utils/orderUtils.js";

const Stats = () => {
  const { orders } = useOrder();
  const validOrders = getValidOrders(orders);

  const metrics = validOrders.reduce(
    (acc, order) => {
      const status = getStatusLower(order);

      acc.totalOrders += 1;

      if (status === "delivered") {
        acc.deliveredOrders += 1;
      }

      if (status === "cancelled") {
        acc.cancelledOrders += 1;
      }

      return acc;
    },
    { totalOrders: 0, deliveredOrders: 0, cancelledOrders: 0 }
  );

  const { totalOrders, deliveredOrders, cancelledOrders } = metrics;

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
