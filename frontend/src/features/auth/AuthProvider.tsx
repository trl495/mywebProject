import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUserId } from "../userSlice";
import CryptoJS from "crypto-js";
import { AuthContext, AuthContextType } from "./AuthContext";
import { useAxios } from "../../hooks/useAxios";

// Accessing environment variables
const apiUrl = "http://localhost:8080";
const MASTER_KEY = import.meta.env.VITE_MASTER_KEY;
const IV_PARAMETER = import.meta.env.VITE_IV_PARAMETER;

// Function to encrypt user ID
const encryptUserId = (userId: string) => {
  const secretKey = CryptoJS.enc.Utf8.parse(MASTER_KEY);
  const iv = CryptoJS.enc.Utf8.parse(IV_PARAMETER);

  const encryptedUserId = CryptoJS.AES.encrypt(userId, secretKey, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  }).toString();

  return encryptedUserId;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() =>
    localStorage.getItem("UserID") ? true : false,
  );

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const axios = useAxios();

  // Check authentication when the component loads
  useEffect(() => {
    const userID = localStorage.getItem("UserID");

    if (userID) {
      const authenticateUser = async () => {
        try {
          // Call the API with the encrypted user ID

          const response = await axios.post(
            `${apiUrl}/api/authenticate/reload`,
            { userID },
            {
              withCredentials: true,
              headers: { "Content-Type": "application/json" },
            },
          );

          if (response.data.authenticated) {
            console.log("Authenticated successfully");
            setIsAuthenticated(true);

            // Persist authentication status
            localStorage.setItem("isAuthenticated", "true");
          } else {
            console.log("Not authenticated, redirecting to login");
            console.log("apiUrl", apiUrl);
            setIsAuthenticated(false);
            localStorage.removeItem("UserID");
            localStorage.removeItem("isAuthenticated");
            // navigate("/login");
          }
        } catch (error) {
          console.error("Authentication failed:", error);
          setIsAuthenticated(false);
          localStorage.removeItem("UserID");
          localStorage.removeItem("isAuthenticated");
          // navigate("/login");
        }
      };

      authenticateUser();
    } else {
      console.log("No userID found in localStorage, redirecting to login");
      setIsAuthenticated(false);
      navigate("/login");
    }
  }, [axios]);

  const login = async (username: string, password: string) => {
    try {
      // Encrypt username and password
      const secretKey = CryptoJS.enc.Utf8.parse(MASTER_KEY);
      const iv = CryptoJS.enc.Utf8.parse(IV_PARAMETER);

      const encryptedUsername = CryptoJS.AES.encrypt(username, secretKey, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }).toString();

      const encryptedPassword = CryptoJS.AES.encrypt(password, secretKey, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }).toString();

      // Make login request with encrypted credentials
      const response = await axios.post(
        `${apiUrl}/api/auth/login`,
        {}, // Adjust body as per API's requirement
        {
          headers: {
            "Content-Type": "application/json",
            "AES-Encrypted-Username": encryptedUsername,
            "AES-Encrypted-Password": encryptedPassword,
          },
          withCredentials: true,
        },
      );

      if (response.data) {
        const { userid } = response.data;

        // Encrypt the user ID for storage
        const encryptedUserID = encryptUserId(userid);

        // Dispatch the user ID to the store
        dispatch(setUserId(userid));

        // Call the Authentication API
        const authResponse = await axios.post(`${apiUrl}/api/authenticate`, {
          userID: encryptedUserID,
          authenticated: true,
        });

        if (authResponse.data.authenticated) {
          setIsAuthenticated(true);
          localStorage.setItem("UserID", encryptedUserID);
          navigate("/dashboard");
        }
      }
    } catch (error: any) {
      console.error("Login failed:", error.response?.data?.message);
      setIsAuthenticated(false);
      let errorMessage = "Error occurs during login";

      if (error.response) {
        // The server responded with an error status code
        console.error("Error response data:", error.response.data);
        if (error.response.data) {
          if (typeof error.response.data === "string") {
            errorMessage = error.response.data;
          } else if (typeof error.response.data === "object") {
            if (
              error.response.data.error &&
              error.response.data.error.message
            ) {
              errorMessage = error.response.data.error.message;
            } else if (error.response.data.message) {
              errorMessage = error.response.data.message;
            } else {
              errorMessage = JSON.stringify(error.response.data);
            }
          }
        }
      } else if (error.request) {
        // The request was made but no response was received
        console.error("Error request:", error.request);
        errorMessage = "No response received from server";
      } else {
        // Something else happened
        console.error("Error message:", error.message);
        errorMessage = error.message;
      }

      throw new Error(
        errorMessage || "Login failed. Please check your credentials.",
      );
    }
  };
  const login1 = async (username: string, password: string) => {
    try {
      // Encrypt username and password
      const secretKey = CryptoJS.enc.Utf8.parse(MASTER_KEY);
      const iv = CryptoJS.enc.Utf8.parse(IV_PARAMETER);

      const encryptedUsername = CryptoJS.AES.encrypt(username, secretKey, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }).toString();

      const encryptedPassword = CryptoJS.AES.encrypt(password, secretKey, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }).toString();

      // Make login request with encrypted credentials
      const response = await axios.post(
        `${apiUrl}/api/auth/login`,
        {}, // Adjust body as per API's requirement
        {
          headers: {
            "Content-Type": "application/json",
            "aes-encrypted-username": encryptedUsername,
            "aes-encrypted-password": encryptedPassword,
          },
          withCredentials: true,
        },
      );

      if (response.data) {
        const { userid } = response.data;

        // Encrypt the user ID for storage
        const encryptedUserID = encryptUserId(userid);

        // Dispatch the user ID to the store
        dispatch(setUserId(userid));

        // Call the Authentication API
        const authResponse = await axios.post(`${apiUrl}/api/authenticate`, {
          userID: encryptedUserID,
          authenticated: true,
        });

        if (authResponse.data.authenticated) {
          setIsAuthenticated(true);
          localStorage.setItem("UserID", encryptedUserID);
          navigate("/dashboard");
        }
      }
    } catch (error: any) {
      console.error("Login failed:", error.response?.data?.message);
      setIsAuthenticated(false);
      let errorMessage = "Error occurs during login";

      if (error.response) {
        // The server responded with an error status code
        console.error("Error response data:", error.response.data);
        if (error.response.data) {
          if (typeof error.response.data === "string") {
            errorMessage = error.response.data;
          } else if (typeof error.response.data === "object") {
            if (
              error.response.data.error &&
              error.response.data.error.message
            ) {
              errorMessage = error.response.data.error.message;
            } else if (error.response.data.message) {
              errorMessage = error.response.data.message;
            } else {
              errorMessage = JSON.stringify(error.response.data);
            }
          }
        }
      } else if (error.request) {
        // The request was made but no response was received
        console.error("Error request:", error.request);
        errorMessage = "No response received from server";
      } else {
        // Something else happened
        console.error("Error message:", error.message);
        errorMessage = error.message;
      }

      throw new Error(
        errorMessage || "Login failed. Please check your credentials.",
      );
    }
  };
  const login2 = async (username: string, password: string) => {
    try {
      // Encrypt username and password
      const secretKey = CryptoJS.enc.Utf8.parse(MASTER_KEY);
      const iv = CryptoJS.enc.Utf8.parse(IV_PARAMETER);

      const encryptedUsername = CryptoJS.AES.encrypt(username, secretKey, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }).toString();

      const encryptedPassword = CryptoJS.AES.encrypt(password, secretKey, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }).toString();

      // Make login request with encrypted credentials
      const response = await axios.post(
        `${apiUrl}/api/auth/login`,
        {}, // Adjust body as per API's requirement
        {
          headers: {
            "Content-Type": "application/json",
            "aes-encrypted-username": encryptedUsername,
            "aes-encrypted-password": encryptedPassword,
          },
          withCredentials: true,
        },
      );

      if (response.data) {
        const { userid } = response.data;

        // Encrypt the user ID for storage
        const encryptedUserID = encryptUserId(userid);

        // Dispatch the user ID to the store
        dispatch(setUserId(userid));

        // Call the Authentication API
        const authResponse = await axios.post(`${apiUrl}/api/authenticate`, {
          userID: encryptedUserID,
          authenticated: true,
        });

        if (authResponse.data.authenticated) {
          setIsAuthenticated(true);
          localStorage.setItem("UserID", encryptedUserID);
          navigate("/dashboard");
        }
      }
    } catch (error: any) {
      console.error("Login failed:", error.response?.data?.message);
      setIsAuthenticated(false);
      let errorMessage = "Error occurs during login";

      if (error.response) {
        // The server responded with an error status code
        console.error("Error response data:", error.response.data);
        if (error.response.data) {
          if (typeof error.response.data === "string") {
            errorMessage = error.response.data;
          } else if (typeof error.response.data === "object") {
            if (
              error.response.data.error &&
              error.response.data.error.message
            ) {
              errorMessage = error.response.data.error.message;
            } else if (error.response.data.message) {
              errorMessage = error.response.data.message;
            } else {
              errorMessage = JSON.stringify(error.response.data);
            }
          }
        }
      } else if (error.request) {
        // The request was made but no response was received
        console.error("Error request:", error.request);
        errorMessage = "No response received from server";
      } else {
        // Something else happened
        console.error("Error message:", error.message);
        errorMessage = error.message;
      }

      throw new Error(
        errorMessage || "Login failed. Please check your credentials.",
      );
    }
  };
  const login3 = async (username: string, password: string) => {
    try {
      // Encrypt username and password
      const secretKey = CryptoJS.enc.Utf8.parse(MASTER_KEY);
      const iv = CryptoJS.enc.Utf8.parse(IV_PARAMETER);

      const encryptedUsername = CryptoJS.AES.encrypt(username, secretKey, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }).toString();

      const encryptedPassword = CryptoJS.AES.encrypt(password, secretKey, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }).toString();

      // Make login request with encrypted credentials
      const response = await axios.post(
        `${apiUrl}/api/auth/login`,
        {}, // Adjust body as per API's requirement
        {
          headers: {
            "Content-Type": "application/json",
            "aes-encrypted-username": encryptedUsername,
            "aes-encrypted-password": encryptedPassword,
          },
          withCredentials: true,
        },
      );

      if (response.data) {
        const { userid } = response.data;

        // Encrypt the user ID for storage
        const encryptedUserID = encryptUserId(userid);

        // Dispatch the user ID to the store
        dispatch(setUserId(userid));

        // Call the Authentication API
        const authResponse = await axios.post(
          `${apiUrl}/api/authenticate`,
          {
            userID: encryptedUserID,
            authenticated: true,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true,
          },
        );

        if (authResponse.data.authenticated) {
          setIsAuthenticated(true);
          localStorage.setItem("UserID", encryptedUserID);
          navigate("/dashboard");
        }
      }
    } catch (error: any) {
      console.error("Login failed:", error.response?.data?.message);
      setIsAuthenticated(false);
      let errorMessage = "Error occurs during login";

      if (error.response) {
        // The server responded with an error status code
        console.error("Error response data:", error.response.data);
        if (error.response.data) {
          if (typeof error.response.data === "string") {
            errorMessage = error.response.data;
          } else if (typeof error.response.data === "object") {
            if (
              error.response.data.error &&
              error.response.data.error.message
            ) {
              errorMessage = error.response.data.error.message;
            } else if (error.response.data.message) {
              errorMessage = error.response.data.message;
            } else {
              errorMessage = JSON.stringify(error.response.data);
            }
          }
        }
      } else if (error.request) {
        // The request was made but no response was received
        console.error("Error request:", error.request);
        errorMessage = "No response received from server";
      } else {
        // Something else happened
        console.error("Error message:", error.message);
        errorMessage = error.message;
      }

      throw new Error(
        errorMessage || "Login failed. Please check your credentials.",
      );
    }
  };
  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("UserID");
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, login, logout, login1, login2, login3 }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const UseAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
