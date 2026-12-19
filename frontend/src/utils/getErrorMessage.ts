export const getErrorMessage = (error: any, fallback: string): string => {
  if (error.response?.data) {
    const data = error.response.data;
    if (typeof data === "string") return data;
    return data.error?.message || data.message || JSON.stringify(data);
  }
  if (error.request) return "No response received from server";
  return error.message || fallback;
};
