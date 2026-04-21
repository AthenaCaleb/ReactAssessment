import { Link } from "react-router-dom";

const OrderCard = ({ order }) => {
  return (
    <article style={{ border: "1px solid #ddd", padding: "0.75rem", marginBottom: "0.5rem" }} data-testid="order-item">
      <h3 style={{ margin: 0 }}>
        <Link to={`/orders/${order.orderId}`}>Order {order.orderId}</Link>
      </h3>
      <p style={{ margin: "0.25rem 0" }}>
        Customer: {order.customerName} | Restaurant: {order.restaurant}
      </p>
      <p style={{ margin: "0.25rem 0" }}>
        Total: ${order.totalAmount} | Status: {order.status}
      </p>
      <p style={{ margin: "0.25rem 0" }}>
        Delivery Time: {order.deliveryTime} | Rating: {order.rating}
      </p>
    </article>
  );
};

export default OrderCard;
