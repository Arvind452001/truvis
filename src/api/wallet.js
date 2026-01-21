import axiosInstance from "../utils/axiosInstance";

export const createPaymentIntent = (amount) => {
  return axiosInstance.post("/wallet/create-payment-intent", { amount });
};

export const getSavedCards = () => {
  return axiosInstance.get("/wallet/saved-cards");
};

export const chargeSavedCard = (data) => {
  return axiosInstance.post("/wallet/charge-saved-card", data);
};

export const removeSavedCard = (id) => {
  return axiosInstance.post("/wallet/remove-saved-card", {
    payment_method_id: id,
  });
};
