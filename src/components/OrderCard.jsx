import { Link } from "react-router-dom";
import { getCustomerName, isFiniteNumber } from "../utils/orderUtils.js";

const OrderCard = ({ order }) => {
  const customerName = getCustomerName(order);
  const hasRating = isFiniteNumber(order?.rating);

  return (
    <article style={{ border: "1px solid #ddd", padding: "0.75rem", marginBottom: "0.5rem" }} data-testid="order-item">
      <h3 style={{ margin: 0 }}>
        <Link to={`/orders/${order.orderId}`}>Order {order.orderId}</Link>
      </h3>
      <p style={{ margin: "0.25rem 0" }}>
        Customer: {customerName} | Restaurant: {order.restaurant || "N/A"}
      </p>
      <p style={{ margin: "0.25rem 0" }}>
        Total: ${order.totalAmount} | Status: {order.status}
      </p>
      <p style={{ margin: "0.25rem 0" }}>Delivery Time: {order.deliveryTime ?? "N/A"}</p>
      {hasRating ? <p style={{ margin: "0.25rem 0" }}>Rating: {order.rating}</p> : null}
    </article>
  );
};

export default OrderCard;
