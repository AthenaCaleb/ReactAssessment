import { createContext, useContext, useReducer, useEffect } from "react";
import OrderReducer from "../reducer/Orderreducer.jsx";
import { getToken, getDataset } from "../services/api.js";

const initialState = {
  orders: [],
  loading: true,
};

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [state, dispatch] = useReducer(OrderReducer, initialState);

  // Fetch orders from server
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // Step 1: Get Token
        const tokenRes = await getToken(
          "E0223008",
          "380507",
          "orders",
        );

        // Step 2: Fetch dataset
        const orders = await getDataset(tokenRes.token, tokenRes.dataUrl);
        console.log("Fetched_orders:", orders);
        dispatch({ type: "SET_ORDERS", payload: orders });
      } catch (err) {
        console.error("Error fetching data:", err.message);
      }
    };

    fetchOrders();
  }, []);

  return (
    <OrderContext.Provider
      value={{
        orders: state.orders,
        loading: state.loading,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => useContext(OrderContext);
