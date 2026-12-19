import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Snackbar,
  Skeleton,
  Grid,
} from "@mui/material";

import { useAxios } from "../../hooks/useAxios";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
// Define the shape of customer data
interface Customer {
  id: number;
  customerName: string;
  selectedCountry: string;
  selectedState: string;
  selectedCity: string;
}
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);
// API URL (Replace with your actual API URL)
const apiUrl = import.meta.env.VITE_API_URL;

const ViewCustomer: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );

  const axios = useAxios();
  useEffect(() => {
    // Fetch customer data when component loads
    axios
      .get(`${apiUrl}/api/customers`)
      .then((response) => {
        setCustomers(response.data);
        console.log(response.data);
      })
      .catch((error) => {
        let errorMessage = "Error on loading Customer";

        if (error.response) {
          // The server responded with an error status code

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

          errorMessage = "No response received from server";
        } else {
          // Something else happened
          console.error("Error message:", error.message);
          errorMessage = error.message;
        }
        setSnackbarMessage(errorMessage);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        setLoading(false);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Close the Snackbar
  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box sx={{ p: 4, bgcolor: "#f4f5f7", minHeight: "100vh" }}>
      {/* Page Heading */}
      <Typography
        variant="h4"
        gutterBottom
        align="center"
        sx={{
          fontWeight: "bold",
          color: "#1e293b", // Muted dark blue for heading
          mb: 4,
          textTransform: "uppercase",
          letterSpacing: 1.5, // Spacing for modern look
        }}
      >
        View Customers
      </Typography>

      {loading ? (
        // Skeleton fallback content
        <Grid container spacing={3}>
          {[...Array(6)].map((_, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Skeleton
                variant="rectangular"
                height={150}
                sx={{
                  borderRadius: 3,
                  bgcolor: "#e0e0e0",
                }}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        // Render customer cards
        <Grid container spacing={3}>
          {customers.map((customer) => (
            <Grid item xs={12} sm={6} md={4} key={customer.id}>
              <Card
                sx={{
                  boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)", // Softer shadow for professional look
                  borderRadius: "16px",
                  transition: "transform 0.3s ease-in-out",
                  "&:hover": {
                    transform: "scale(1.05)",
                    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
                  },
                  backgroundColor: "#ffffff", // Card background color
                }}
              >
                <CardContent>
                  {/* Customer Name */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      color: "#0d47a1", // Dark blue color for name
                      mb: 1,
                    }}
                  >
                    {customer.customerName}
                  </Typography>

                  {/* Customer Details */}
                  <Typography
                    variant="body2"
                    sx={{ color: "#43a047", mb: 1 }} // Green color for country
                  >
                    Country: {customer.selectedCountry}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#fb8c00", mb: 1 }} // Orange color for state
                  >
                    State: {customer.selectedState}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#8e24aa" }} // Purple color for city
                  >
                    City: {customer.selectedCity}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Snackbar for success and error messages */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{
          "& .MuiAlert-filledSuccess": {
            backgroundColor: "#2e7d32", // Darker green for success
          },
          "& .MuiAlert-filledError": {
            backgroundColor: "#c62828", // Darker red for error
          },
          "& .MuiAlert-message": {
            color: "#fff", // Bright white text color
          },
          "& .MuiAlert-icon": {
            color: "#fff", // Bright white icon color
          },
        }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbarSeverity}
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ViewCustomer;
