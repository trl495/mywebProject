import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  LinearProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAxios } from "../../hooks/useAxios";

// MyProject component
const MyProject: React.FC = () => {
  const [role, setRole] = useState<string | null>(null); // Store user role
  const [loading, setLoading] = useState<boolean>(true); // Loading state
  const [error, setError] = useState<string | null>(null); // Error state
  const navigate = useNavigate();
  const axios = useAxios(navigate);

  const apiUrl = import.meta.env.VITE_API_URL; // Get API URL from environment variable
  const userID = localStorage.getItem("UserID"); // Get UserID from localStorage

  // Function to handle navigation
  const handleFetchToPrivacyControl = () => {
    navigate("/loginHandler"); // Navigate to the "/loginHandle" route
  };

  // useEffect to call the API on component load
  useEffect(() => {
    if (!userID) {
      setError("User ID not found"); // Set error if UserID is not available in localStorage
      setLoading(false);
      return;
    }

    axios
      .post(
        `${apiUrl}/api/prv`,
        {
          userID: userID,
        },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        },
      )
      .then((response) => {
        setRole(response.data); // Assuming the role is in response.data.role
        setLoading(false); // Set loading to false once data is fetched
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load user role");
        setLoading(false); // Set loading to false in case of error
      });
  }, []);

  return (
    <>
      {loading && (
        <LinearProgress
          sx={{
            height: 4,
            "& .MuiLinearProgress-bar": { backgroundColor: "red" },
          }}
        />
      )}

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: 2,
        }}
      >
        <Card
          sx={{
            maxWidth: {
              xs: 300,
              sm: 400,
              md: 500,
              lg: 800,
              xl: 1000,
            },
            margin: 2,
            boxShadow: 5,
            borderRadius: 3,
            padding: 3,
            backgroundColor: "#f9f9f9",
          }}
        >
          <CardContent>
            <Typography
              variant="h5"
              component="div"
              gutterBottom
              sx={{ textAlign: "center", fontWeight: "bold" }}
            >
              Venkatesh T
            </Typography>
            <Typography sx={{ mb: 1.5 }} color="text.secondary" align="center">
              Full-Stack Web Application
            </Typography>

            {/* Main content with improved alignment */}
            <Box sx={{ mt: 2 }}>
              {/* Technologies */}
              <Typography
                variant="body1"
                sx={{ fontWeight: "bold", color: "#2c3e50" }}
              >
                Technologies:
              </Typography>
              <Typography variant="body2" sx={{ ml: 2, mb: 2 }}>
                React + vite + TypeScript , Spring Boot, version control: git-Up
              </Typography>

              {/* Frontend */}
              <Typography
                variant="body1"
                sx={{ fontWeight: "bold", color: "#2c3e50" }}
              >
                Frontend:
              </Typography>
              <Typography variant="body2" sx={{ ml: 2, mb: 2 }}>
                Authentication, Session Management, AES Encryption, Lazy
                Loading, Toast Messages
              </Typography>

              {/* Backend */}
              <Typography
                variant="body1"
                sx={{ fontWeight: "bold", color: "#2c3e50" }}
              >
                Backend:
              </Typography>
              <Typography variant="body2" sx={{ ml: 2, mb: 2 }}>
                Authentication, Authorization, Session Management,
                Hibernate,swagger UI,DatabaseHealthController, ApiRateLimit,
                <br></br>Docker-image-configuration
              </Typography>

              {/* Database */}
              <Typography
                variant="body1"
                sx={{ fontWeight: "bold", color: "#2c3e50" }}
              >
                Database:
              </Typography>
              <Typography variant="body2" sx={{ ml: 2, mb: 2 }}>
                MySQL
              </Typography>
            </Box>

            {/* Loading indicator */}
            {/* {loading && (
            <CircularProgress
              size={24}
              sx={{ display: "block", margin: "0 auto" }}
            />
          )} */}

            {/* Error message */}
            {error && (
              <Typography variant="body2" color="error" align="center">
                {error}
              </Typography>
            )}

            {/* Conditionally render button if user is admin */}
            {!loading && !error && role === "admin" && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleFetchToPrivacyControl}
                  sx={{
                    marginTop: 2,
                    padding: "20px 20px",
                    borderRadius: 2,
                  }}
                >
                  Privacy Control
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </>
  );
};

export default MyProject;
