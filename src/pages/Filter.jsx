import React, { useState } from "react";
import { useOrder } from "../context/Ordercontext.jsx";
import OrderCard from "../components/OrderCard.jsx";
import { getValidOrders } from "../utils/orderUtils.js";

const Filter = () => {
  const { orders, loading, error } = useOrder();
  const [filter, setFilter] = useState("");
  const validOrders = getValidOrders(orders);
  const normalizedFilter = filter.trim().toLowerCase();

  const filteredOrders = normalizedFilter
    ? validOrders.filter((order) =>
        (order.restaurant || "").toLowerCase().includes(normalizedFilter)
      )
    : [];

  return (
    <div className="app-container">
      <h1>Filter Orders</h1>
      <input
        type="text"
        placeholder="Filter by restaurant name"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        data-testid="filter-input"
      />
      {loading ? <p>Loading orders...</p> : null}
      {!loading && error ? <p>{error}</p> : null}
      {!loading && !error && !normalizedFilter ? <p>Please enter a restaurant name.</p> : null}
      {!loading && !error && normalizedFilter && filteredOrders.length === 0 ? <p>No results found</p> : null}
      <section>
        {filteredOrders.map((order) => (
          <OrderCard key={order.orderId} order={order} />
        ))}
      </section>
    </div>
  );
};

export default Filter;
