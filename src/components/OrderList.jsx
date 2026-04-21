import { useOrder } from "../context/Ordercontext.jsx";
import OrderCard from "./OrderCard.jsx";
import { getValidOrders } from "../utils/orderUtils.js";

const OrderList = () => {
  const { orders, loading, error } = useOrder();
  const validOrders = getValidOrders(orders);

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p>{error}</p>;

  if (!validOrders.length) return <p>No valid orders found.</p>;

  return (
    <section>
      {validOrders.map((order) => (
        <OrderCard key={order.orderId} order={order} />
      ))}
    </section>
  );
};

export default OrderList;
