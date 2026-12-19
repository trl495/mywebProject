import React, { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Grid,
  Button,
  Modal,
  Typography,
  Card,
  CardContent,
  Skeleton,
  IconButton,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  SelectChangeEvent,
  Snackbar,
} from "@mui/material";
import { useAxios } from "../../hooks/useAxios";
import MuiAlert, { AlertProps } from "@mui/material/Alert";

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

const categories = [
  "Mobile",
  "Pendrive",
  "Laptop",
  "Earphone",
  "Tab",
  "Printer",
  "SysGadget",
  "Modem",
];

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);

const SaleList: React.FC = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [open, setOpen] = useState<boolean>(false);
  const [categoryName, setCategoryName] = useState<string>("");
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );

  const [isDisabled, setIsDisabled] = useState(false);
  const axios = useAxios();
  const apiUrl = import.meta.env.VITE_API_URL;

  const fetchSales = async (category: string | null = null) => {
    setIsDisabled(true);
    try {
      setLoading(true);
      let response;
      if (category) {
        response = await axios.get(`${apiUrl}/api/sales/category/${category}`, {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        });
      } else {
        response = await axios.get(`${apiUrl}/api/sales`, {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        });
      }
      setSales(response.data);
      setIsDisabled(false);
    } catch (error: any) {
      setIsDisabled(false);
      console.error("Error fetching sales data:", error);

      let errorMessage = "Error Displaying Sales";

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

      setSnackbarMessage(errorMessage);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (event: SelectChangeEvent<string>) => {
    setCategoryName(event.target.value as string);
  };

  const handleShowAll = () => {
    setCategoryName("");
    fetchSales();
  };

  const handleFetchByCategory = () => {
    if (categoryName) {
      fetchSales(categoryName);
    }
  };

  const handleOpen = (sale: Sale) => {
    setSelectedSale(sale);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <Box
      sx={{
        padding: 4,
        backgroundColor: "#f0f2f5",
        minHeight: "100vh",
        color: "#333",
      }}
    >
      <Typography
        variant="h4"
        sx={{ marginBottom: 3, fontWeight: "bold", color: "#3a3a3a" }}
        align="center"
      >
        Sales Overview
      </Typography>

      {/* Select List and Show All Button */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 4,
          gap: 2,
        }}
      >
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="category-select-label">Select Category</InputLabel>
          <Select
            labelId="category-select-label"
            value={categoryName}
            onChange={handleCategoryChange}
            label="Select Category"
            variant="outlined"
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button
            variant="contained"
            color="primary"
            disabled={isDisabled}
            onClick={handleFetchByCategory}
          >
            Fetch by Category
          </Button>
          <Button
            variant="outlined"
            disabled={isDisabled}
            color="secondary"
            onClick={handleShowAll}
          >
            Show All
          </Button>
        </Box>
      </Box>

      <Grid container spacing={4}>
        {loading ? (
          // Skeletons for loading state
          Array.from(new Array(3)).map((_, index) => (
            <Grid item xs={12} sm={6} md={4} xl={4} key={index}>
              <Card>
                <Skeleton variant="rectangular" width="100%" height={250} />
                <CardContent>
                  <Skeleton variant="text" />
                  <Skeleton variant="text" width="60%" />
                  <Skeleton variant="text" width="80%" />
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : sales.length > 0 ? (
          sales.map((sale) => (
            <Grid item xs={12} sm={6} md={4} xl={4} key={sale.id}>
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
                    Total Quantity: {sale.totalQuantity}
                  </Typography>
                  <Typography sx={{ marginBottom: 1 }}>
                    Total Amount: ₹{sale.totalAmount}
                  </Typography>
                  <Box sx={{ textAlign: "center", marginTop: 2 }}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => handleOpen(sale)}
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
          ))
        ) : (
          <Grid item xs={12}>
            <Typography variant="h6" align="center" sx={{ marginTop: 4 }}>
              No Sales Data Available. Please select a category or click "Show
              All."
            </Typography>
          </Grid>
        )}
      </Grid>

      {/* Modal for detailed view */}
      <Modal open={open} onClose={handleClose}>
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
            <>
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
            </>
          )}
        </Box>
      </Modal>

      {/* Snackbar for displaying messages */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{
          "& .MuiAlert-filledSuccess": {
            backgroundColor: "#2e7d32",
          },
          "& .MuiAlert-filledError": {
            backgroundColor: "#c62828",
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
  );
};

export default SaleList;
