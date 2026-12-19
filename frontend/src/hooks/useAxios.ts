// import axios from "axios";

// // Get the API URL from Vite's environment variables
// const apiUrl = import.meta.env.VITE_API_URL;

// const axiosInstance = axios.create({
//   baseURL: apiUrl, // Use the API URL from Vite environment
//   withCredentials: true, // Allows sending cookies for cross-site requests
//   headers: {
//     "Content-Type": "application/json", // Set content type
//   },
// });

// export const useAxios = (
//   navigate: (path: string, options?: { state?: any }) => void
// ) => {
//   // Add response interceptor to handle session expiration
//   axiosInstance.interceptors.response.use(
//     (response) => response, // Pass successful responses through
//     (error) => {
//       if (error.response && error.response.status === 440) {
//         const errorMessage =
//           error.response.data.message || "Session has expired";
//         // Redirect user to login if session expired
//         navigate("/login", {
//           state: { message: errorMessage },
//         });
//       }
//       if (error.response && error.response.status === 416) {
//         const errorMessage =
//           error.response.data.message || "Resource limit exceeds!!";
//         // Redirect user to login if session expired
//         navigate("/login", {
//           state: { message: errorMessage },
//         });
//       }
//       return Promise.reject(error); // Reject on error
//     }
//   );

//   return axiosInstance;
// };
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosClient";

export const useAxios = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const id = axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        const status = error.response?.status;
        if (status === 440 || status === 416) {
          const fallback =
            status === 440 ? "Session has expired" : "Resource limit exceeds!!";
          navigate("/login", {
            state: { message: error.response.data?.message || fallback },
          });
        }
        return Promise.reject(error);
      },
    );

    // Component unmount aagum bodhu interceptor remove aagum
    return () => axiosInstance.interceptors.response.eject(id);
  }, [navigate]);

  return axiosInstance;
};
