/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer, useEffect } from "react";
import OrderReducer from "../reducer/Orderreducer.jsx";
import { getToken, getDataset } from "../services/api.js";

const initialState = {
  orders: [],
  error: "",
  loading: true,
};

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [state, dispatch] = useReducer(OrderReducer, initialState);

  useEffect(() => {
    const STUDENT_ID = import.meta.env.VITE_STUDENT_ID || "E0223008";
    const PASSWORD = import.meta.env.VITE_STUDENT_PASSWORD || "380507";
    const DATA_SET = import.meta.env.VITE_DATA_SET || "setA";

    const fetchOrders = async () => {
      dispatch({ type: "FETCH_START" });

      try {
        const tokenRes = await getToken(STUDENT_ID, PASSWORD, DATA_SET);
        const orders = await getDataset(tokenRes.token, tokenRes.dataUrl);
        dispatch({ type: "SET_ORDERS", payload: orders });
      } catch (err) {
        dispatch({
          type: "SET_ERROR",
          payload: err?.response?.data?.message || err.message || "Failed to fetch orders",
        });
      }
    };

    fetchOrders();
  }, []);

  return (
    <OrderContext.Provider
      value={{
        orders: state.orders,
        error: state.error,
        loading: state.loading,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => useContext(OrderContext);
