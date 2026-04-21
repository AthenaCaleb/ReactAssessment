import { useOrder } from "../context/Ordercontext.jsx";
import OrderCard from "./OrderCard.jsx";

const OrderList = () => {
  const { orders, loading } = useOrder();

  if (loading) return <p>Loading orders...</p>;

  if (!orders.length) return <p>No orders found.</p>;

  return (
    <section>
      {orders.map((order) => (
        <OrderCard key={order.orderId} order={order} />
      ))}
    </section>
  );
};

export default OrderList;
