import axiosClient from "./axiosClient";
import { CreateSalePayload } from "../types/sale";

export const createSale = (payload: CreateSalePayload) =>
  axiosClient.post("/api/sales", payload).then((res) => res.data);

export const getAllSales = () =>
  axiosClient.get("/api/sales").then((res) => res.data);

export const getSaleById = (id: string) =>
  axiosClient.get(`/api/sales/${id}`).then((res) => res.data);

export const getSalesByCategory = (categoryName: string) =>
  axiosClient
    .get(`/api/sales/category/${categoryName}`)
    .then((res) => res.data);
