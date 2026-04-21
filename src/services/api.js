import axios from "axios";

const BASE_URL = "https://t4e-testserver.onrender.com/api";

const extractDatasetArray = (responseData) => {
  const payload = responseData?.data;

  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.orders)) {
    return payload.orders;
  }

  if (payload && typeof payload === "object") {
    const firstArrayValue = Object.values(payload).find((value) => Array.isArray(value));
    return Array.isArray(firstArrayValue) ? firstArrayValue : [];
  }

  return [];
};

export const getToken = async (studentId, password, set) => {
  const { data } = await axios.post(`${BASE_URL}/public/token`, {
    studentId,
    password,
    set,
  });

  return data;
};

export const getDataset = async (token, dataUrl) => {
  const { data } = await axios.get(`${BASE_URL}${dataUrl}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return extractDatasetArray(data);
};
