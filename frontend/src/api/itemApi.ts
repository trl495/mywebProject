import axiosClient from "./axiosClient";

export const searchItems = (keyword: string) =>
  axiosClient
    .get("/api/items/search", { params: { keyword } })
    .then((res) => res.data);
