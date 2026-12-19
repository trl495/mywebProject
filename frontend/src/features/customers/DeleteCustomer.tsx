import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Modal,
  Typography,
  Skeleton,
  Snackbar,
  CircularProgress,
  LinearProgress,
} from "@mui/material";
import { useAxios } from "../../hooks/useAxios";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
// Define the Customer type
interface Customer {
  id: number;
  customerName: string;
  selectedCountry: string;
  selectedState: string;
  selectedCity: string;
}

const apiUrl = import.meta.env.VITE_API_URL;
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);
const DeleteCustomer: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadings, setLoadings] = useState(false);

  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const axios = useAxios();
  // Fetch customers when the component loads
  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = () => {
    setLoading(true);
    axios
      .get(`${apiUrl}/api/customers`)
      .then((response) => {
        setCustomers(response.data);
        setLoading(false);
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
      });
  };

  // Open the modal with selected customer for deletion
  const handleOpenModal = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  // Close the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCustomer(null);
  };

  // Handle Snackbar Close
  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  // Handle customer delete
  const handleCustomerDelete = () => {
    if (!selectedCustomer) return;

    setIsDeleting(true);
    setLoadings(true);
    axios
      .delete(`${apiUrl}/api/customers/${selectedCustomer.id}`)
      .then(() => {
        setLoadings(false);
        setIsDeleting(false);
        setSnackbarMessage(
          `Customer ${selectedCustomer.customerName} deleted successfully!`,
        );
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        handleCloseModal();
        fetchCustomers(); // Refresh the customer list
      })
      .catch((error) => {
        setIsDeleting(false);
        setLoadings(false);
        let errorMessage = "Error on delete Customer";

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

        setSnackbarMessage(`${errorMessage} ${selectedCustomer.customerName}.`);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      })
      .finally(() => {
        setIsDeleting(false);
      });
  };

  return (
    <>
      {loadings && (
        <LinearProgress
          sx={{
            height: 4,
            "& .MuiLinearProgress-bar": { backgroundColor: "red" },
          }}
        />
      )}

      <Box sx={{ padding: 4, bgcolor: "#f3f4f6", minHeight: "100vh" }}>
        <Typography
          variant="h4"
          gutterBottom
          sx={{ textAlign: "center", color: "#1e293b", fontWeight: 700 }}
        >
          Customer List
        </Typography>

        {/* Show loading skeleton or customer grid */}
        {loading ? (
          <Grid container spacing={3}>
            {[1, 2, 3, 4, 5].map((skeletonItem) => (
              <Grid item xs={12} sm={6} md={4} key={skeletonItem}>
                <Skeleton variant="rectangular" width="100%" height={200} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Grid container spacing={3}>
            {customers.map((customer) => (
              <Grid item xs={12} sm={6} md={4} key={customer.id}>
                <Card
                  sx={{
                    boxShadow: 6,
                    borderRadius: "16px", // Rounded corners for the card
                    bgcolor: "#ffffff",
                    transition: "0.3s",
                    ":hover": {
                      transform: "translateY(-5px)",
                      boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
                    },
                  }}
                >
                  <CardContent
                    sx={{ position: "relative", paddingBottom: "64px" }}
                  >
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 600, color: "blue" }} // Dark blue-gray for title
                    >
                      {customer.customerName}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{ color: "#4b5563", fontSize: "0.875rem" }} // Medium gray for country
                    >
                      Country: {customer.selectedCountry}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "#6b7280", fontSize: "0.875rem" }} // Lighter gray for state
                    >
                      State: {customer.selectedState}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "#6b7280", fontSize: "0.875rem" }} // Same lighter gray for city
                    >
                      City: {customer.selectedCity}
                    </Typography>

                    {/* Outlined Button aligned to the bottom-right */}
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 16,
                        right: 16,
                      }}
                    >
                      <Button
                        variant="outlined" // Outlined button style
                        color="error"
                        onClick={() => handleOpenModal(customer)}
                        sx={{
                          padding: "4px 8px", // Minimized padding for a smaller button
                          fontSize: "0.75rem", // Smaller text size
                          borderColor: "#ef4444",
                          color: "#ef4444",
                          borderRadius: "8px", // Added border radius
                          ":hover": {
                            borderColor: "#dc2626",
                            color: "#dc2626",
                            borderRadius: 8, // Ensures border radius on hover
                          },
                        }}
                      >
                        Delete
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Delete Confirmation Modal */}
        <Modal
          open={isModalOpen}
          onClose={handleCloseModal}
          aria-labelledby="delete-customer-modal"
          aria-describedby="delete-customer-confirmation"
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: { xs: "90%", sm: 400 }, // Responsive width
              maxWidth: "500px", // Optional: Max width for larger screens
              bgcolor: "background.paper",
              boxShadow: 24,
              borderRadius: 3,
              p: 2, // Reduced padding for mobile
            }}
          >
            {selectedCustomer && (
              <>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: "#1e293b",
                    textAlign: "center",
                  }} // Centered title
                >
                  Delete Customer
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ mt: 2, color: "#64748b", textAlign: "center" }}
                >
                  Are you sure you want to delete{" "}
                  <strong>{selectedCustomer.customerName}</strong>?
                </Typography>
                <Box
                  sx={{ mt: 4, display: "flex", justifyContent: "center" }} // Center buttons
                >
                  <Button onClick={handleCloseModal} sx={{ mr: 1 }}>
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    color="secondary"
                    onClick={handleCustomerDelete}
                    disabled={isDeleting}
                    sx={{
                      bgcolor: "#ef4444",
                      ":hover": { bgcolor: "#dc2626" },
                    }}
                  >
                    {isDeleting ? <CircularProgress size={24} /> : "Delete"}
                  </Button>
                </Box>
              </>
            )}
          </Box>
        </Modal>

        {/* Snackbar for success or error */}
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={handleSnackbarClose}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          sx={{
            "& .MuiAlert-filledSuccess": {
              backgroundColor: "#16a34a",
            },
            "& .MuiAlert-filledError": {
              backgroundColor: "#dc2626",
            },
            "& .MuiAlert-message": {
              color: "#fff",
            },
            "& .MuiAlert-icon": {
              color: "#fff",
            },
          }}
        >
          <Alert
            onClose={handleSnackbarClose}
            severity={snackbarSeverity}
            sx={{ width: "100%" }}
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Box>
    </>
  );
};

export default DeleteCustomer;
