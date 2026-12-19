import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Skeleton,
  Button,
  Modal,
  IconButton,
  Snackbar,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close"; // Import CloseIcon
import MuiAlert, { AlertProps } from "@mui/material/Alert";
import { useAxios } from "../../hooks/useAxios";
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);
interface Sale {
  id: string;
  totalQuantity: number;
  totalAmount: number;
  customerName: string;
  saledItems: SaledItem[];
}

interface SaledItem {
  itemName: string;
  category: string;
  price: number;
  stock: number;
  quantity: number;
  saledItemAmount: number;
}

interface CategoryBasedReportProps {
  categoryName: string;
}

const CategoryBasedReport: React.FC<CategoryBasedReportProps> = ({
  categoryName,
}) => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  // Snackbar state
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const apiUrl = import.meta.env.VITE_API_URL; // Load API URL from environment

  const axios = useAxios();
  useEffect(() => {
    const fetchSalesByCategory = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${apiUrl}/api/sales/category/${categoryName}`,
          {
            withCredentials: true,
            headers: {
              "Content-Type": "application/json",
            },
          },
        );
        setSales(response.data);
      } catch (error: any) {
        let errorMessage = "Error on categoryBasedReport";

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
        setSnackbarSeverity("error");
        const messageResponse = errorMessage;
        // Retrieve the current value of messageResponse and use it in the Snackbar message
        setSnackbarMessage(`Submission error: ${messageResponse}`);
        setSnackbarOpen(true);
      } finally {
        setLoading(false);
      }
    };

    fetchSalesByCategory();
  }, [categoryName]);

  const handleOpenModal = (sale: Sale) => {
    setSelectedSale(sale);
    setOpenModal(true);
  };
  const handleClose = () => {
    setOpenModal(false);
    setSelectedSale(null);
  };
  // Handle Snackbar close
  const handleCloseSnackbar = (
    _event?: React.SyntheticEvent | Event,
    reason?: string,
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };
  return (
    <>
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
      <Box
        sx={{
          padding: 4,
          backgroundColor: "#f0f2f5",
          maxHeight: "100vh",
          color: "#333",
        }}
      >
        <Typography
          variant="h4"
          sx={{ marginBottom: 3, fontWeight: "bold", color: "#3a3a3a" }}
          align="center"
        >
          Sales Overview for {categoryName}
        </Typography>

        <Grid container spacing={4}>
          {loading
            ? Array.from(new Array(3)).map((_, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
                      transition: "transform 0.3s",
                      "&:hover": {
                        transform: "translateY(-8px)",
                      },
                      backgroundColor: "#fff",
                    }}
                  >
                    <CardContent sx={{ textAlign: "left", paddingBottom: 2 }}>
                      <Skeleton
                        variant="text"
                        sx={{ fontSize: "1.5rem", marginBottom: 1 }}
                      />
                      <Skeleton variant="text" sx={{ marginBottom: 1 }} />
                      <Skeleton variant="text" sx={{ marginBottom: 1 }} />
                      <Skeleton variant="text" sx={{ marginBottom: 1 }} />
                      <Box sx={{ textAlign: "center", marginTop: 2 }}>
                        <Skeleton
                          variant="rectangular"
                          width="80%"
                          height={36}
                        />
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            : sales.map((sale) => (
                <Grid item xs={12} sm={6} md={4} key={sale.id}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
                      transition: "transform 0.3s",
                      "&:hover": {
                        transform: "translateY(-8px)",
                      },
                      backgroundColor: "#fff",
                    }}
                  >
                    <CardContent sx={{ textAlign: "left", paddingBottom: 2 }}>
                      <Typography
                        variant="h6"
                        component="h2"
                        sx={{
                          color: "#4a47a3",
                          marginBottom: 1,
                          fontWeight: 600,
                        }}
                      >
                        Sale Details
                      </Typography>
                      <Typography sx={{ marginBottom: 1 }}>
                        Customer: {sale.customerName}
                      </Typography>
                      <Typography sx={{ marginBottom: 1 }}>
                        Total Quantity: {sale.totalQuantity}
                      </Typography>
                      <Typography sx={{ marginBottom: 1 }}>
                        Total Amount: ₹{sale.totalAmount}
                      </Typography>
                      <Box sx={{ textAlign: "center", marginTop: 2 }}>
                        <Button
                          variant="contained"
                          color="primary"
                          onClick={() => handleOpenModal(sale)}
                          sx={{
                            backgroundColor: "#4a47a3",
                            "&:hover": {
                              backgroundColor: "#6a67ce",
                            },
                          }}
                        >
                          View More
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
        </Grid>

        {/* Modal for detailed view */}
        <Modal open={openModal} onClose={handleClose}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: { xs: "90%", sm: "80%", md: 500 },
              bgcolor: "background.paper",
              boxShadow: 24,
              p: { xs: 2, sm: 3, md: 4 },
              borderRadius: 2,
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <IconButton onClick={handleClose} sx={{ mb: 2 }}>
                <CloseIcon />
              </IconButton>
            </Box>

            {selectedSale && (
              <Box>
                {" "}
                {/* Wrap the following JSX elements in a Box or Fragment */}
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                  Customer Name: {selectedSale.customerName}
                </Typography>
                <Typography sx={{ marginBottom: 1 }}>
                  Total Quantity: {selectedSale.totalQuantity}
                </Typography>
                <Typography sx={{ marginBottom: 3 }}>
                  Total Amount: ₹{selectedSale.totalAmount}
                </Typography>
                <Box>
                  {selectedSale.saledItems.map((item, index) => (
                    <Box
                      key={index}
                      sx={{
                        border: "1px solid #e0e0e0",
                        borderRadius: 2,
                        padding: 2,
                        marginBottom: 2,
                        backgroundColor: "rgba(0, 0, 0, 0.1)",
                      }}
                    >
                      <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                        Item: {item.itemName}
                      </Typography>
                      <Typography>Category: {item.category}</Typography>
                      <Typography>Price: ₹{item.price}</Typography>
                      <Typography>Stock: {item.stock}</Typography>
                      <Typography>Quantity Sold: {item.quantity}</Typography>
                      <Typography>
                        Saled Item Amount: ₹{item.saledItemAmount}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box> // Closing the wrapping Box
            )}
          </Box>
        </Modal>
      </Box>
    </>
  );
};

export default CategoryBasedReport;
