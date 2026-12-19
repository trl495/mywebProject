import axiosClient from "./axiosClient";

export const getCustomers = () =>
  axiosClient.get("/api/customers").then((res) => res.data);
