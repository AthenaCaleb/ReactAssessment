import React from "react";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import MainLayout from "../layout/Mainlayout.jsx";
import Orders from "../pages/Orders.jsx";
import OrderDetail from "../pages/OrderDetail.jsx";
import Filter from "../pages/Filter.jsx";
import Stats from "../pages/Stats.jsx";

const AppRouter = () => {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
          <Route path="/filter" element={<Filter />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="*" element={<Navigate to="/orders" replace />} />
        </Routes>
      </MainLayout>
    </Router>
  );
};

export default AppRouter;
