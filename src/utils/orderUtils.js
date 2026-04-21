export const isFiniteNumber = (value) =>
  typeof value === "number" && Number.isFinite(value);

export const toFiniteNumber = (value, fallback = NaN) => {
  if (isFiniteNumber(value)) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number(value.trim());
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  return fallback;
};

export const getCustomerName = (order) => {
  if (!order || typeof order.customerName !== "string") {
    return "Unknown";
  }

  const trimmedName = order.customerName.trim();
  return trimmedName || "Unknown";
};

const hasValidQuantity = (item) => toFiniteNumber(item?.quantity) > 0;

export const isValidOrder = (order) => {
  if (!order || !Array.isArray(order.items) || order.items.length === 0) {
    return false;
  }

  if (toFiniteNumber(order.totalAmount) <= 0) {
    return false;
  }

  return order.items.every(hasValidQuantity);
};

export const getValidOrders = (orders) =>
  (Array.isArray(orders) ? orders : []).filter((order) => isValidOrder(order));

export const getStatusLower = (order) =>
  typeof order?.status === "string" ? order.status.toLowerCase() : "";

export const getItemSubtotal = (item) => {
  const price = toFiniteNumber(item?.price, 0);
  const quantity = toFiniteNumber(item?.quantity, 0);
  return price * quantity;
};
