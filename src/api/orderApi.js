import api from "./axios";

export const createOrder = (orderData) =>
    api.post("/orders", orderData);

export const getMyOrders = () =>
    api.get("/orders/my-orders");

export const getOrderById = (id) =>
    api.get(`/orders/${id}`);