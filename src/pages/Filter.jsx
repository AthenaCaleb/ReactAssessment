import React, { useState } from "react";
import { useOrder } from "../context/Ordercontext.jsx";
import OrderCard from "../components/OrderCard.jsx";

const Filter = () => {
  const { orders } = useOrder();
  const [filter, setFilter] = useState("");

  const filteredOrders = orders.filter(order =>
    order.status.toLowerCase().includes(filter.toLowerCase()) ||
    order.restaurant.toLowerCase().includes(filter.toLowerCase()) ||
    order.customerName.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1>Filter Orders</h1>
      <input
        type="text"
        placeholder="Filter by status, restaurant, or customer"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        data-testid="filter-input"
      />
      <section>
        {filteredOrders.map((order) => (
          <OrderCard key={order.orderId} order={order} />
        ))}
      </section>
    </div>
  );
};

export default Filter;
