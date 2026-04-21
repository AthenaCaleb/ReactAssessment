const OrderReducer = (state, action) => {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: "",
      };

    case "SET_ORDERS": {
      return {
        ...state,
        orders: Array.isArray(action.payload) ? action.payload : [],
        loading: false,
        error: "",
      };
    }

    case "SET_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload || "Failed to fetch orders",
      };

    default:
      return state;
  }
};

export default OrderReducer;
