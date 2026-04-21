import React from "react";

import OrderList from "../components/OrderList.jsx";

const Orders = () => (
  <div className="app-container">
    <h1 className="main-title">
      Food Delivery Orders
    </h1>
    <OrderList />
  </div>
);

export default Orders;
