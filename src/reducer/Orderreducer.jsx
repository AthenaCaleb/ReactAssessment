const OrderReducer = (state, action) => {
  switch (action.type) {
    case "SET_ORDERS": {
      const cleanedOrders = Array.isArray(action.payload) ? action.payload.filter(order =>
        order &&
        typeof order.orderId === "string" &&
        typeof order.customerName === "string" &&
        typeof order.restaurant === "string" &&
        Array.isArray(order.items) &&
        order.items.every(item =>
          item &&
          typeof item.name === "string" &&
          typeof item.price === "number" &&
          typeof item.quantity === "number"
        ) &&
        typeof order.totalAmount === "number" &&
        typeof order.status === "string" &&
        typeof order.deliveryTime === "string" &&
        (typeof order.rating === "number" || order.rating === null)
      ) : [];
      return {
        ...state,
        orders: cleanedOrders,
        loading: false,
      };
    }

    default:
      console.warn("Unknown action:", action.type);
      return state;
  }
};

export default OrderReducer;
