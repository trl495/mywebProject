import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Typography,
  Snackbar,
  LinearProgress,
} from "@mui/material";
import { useAxios } from "../../hooks/useAxios";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
import "./items.css";

interface ItemData {
  itemName: string;
  category: string;
  price: number;
  stock: number;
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

const apiUrl = import.meta.env.VITE_API_URL;

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);

const ItemCreate: React.FC = () => {
  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [loading, setLoading] = useState(false);

  const [isDisabled, setIsDisabled] = useState(false);
  const [price, setPrice] = useState<string>("");
  const [stock, setStock] = useState<string>("");
  const axios = useAxios();

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*\.?\d{0,2}$/.test(value)) {
      setPrice(value);
    }
  };

  const handleStockChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setStock(value);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (itemName && category && price && stock) {
      const newItem: ItemData = {
        itemName,
        category,
        price: parseFloat(price),
        stock: parseInt(stock, 10),
      };
      setIsDisabled(true);
      setLoading(true);
      axios
        .post(`${apiUrl}/api/items`, newItem, {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          setLoading(false);
          setIsDisabled(false);
          setSnackbarSeverity("success");
          setSnackbarMessage("Item created successfully!");
          setSnackbarOpen(true);
          console.log("response.data.message", response.data);
          resetForm();
        })
        .catch((error) => {
          setLoading(false);
          setIsDisabled(false);
          let errorMessage = "Error on creating item";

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
    } else {
      setSnackbarMessage("Please fill all fields correctly.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const resetForm = () => {
    setItemName("");
    setCategory("");
    setPrice("");
    setStock("");
  };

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
    <div>
      {loading && (
        <LinearProgress
          sx={{
            height: 4,
            "& .MuiLinearProgress-bar": { backgroundColor: "red" },
          }}
        />
      )}
      {/* Snackbar for notifications */}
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
      {/* Form Box */}
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
          width: {
            xs: "270px", // Full width for extra small screens
            sm: "400px",
            md: "500px",
            lg: "550px",
          },
          margin: "0 auto",
          mt: 5,
          p: 4,
          borderRadius: 4,
          boxShadow: 4,
          backgroundColor: "#f9f9f9",
        }}
      >
        {/* Heading */}
        <Typography
          variant="h4"
          align="center"
          sx={{
            fontWeight: "bold",
            color: "#1976d2",
            marginBottom: 2,
          }}
        >
          Create New Item
        </Typography>

        {/* Item Name */}
        <TextField
          label="Item Name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          fullWidth
          required
          sx={{
            "& .MuiInputBase-root": {
              borderRadius: 3,
            },
          }}
        />

        {/* Category */}
        <TextField
          label="Category"
          select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          fullWidth
          required
          sx={{
            "& .MuiInputBase-root": {
              borderRadius: 3,
            },
          }}
        >
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </TextField>

        {/* Price */}
        <TextField
          label="Price (₹)"
          type="text"
          value={price}
          onChange={handlePriceChange}
          fullWidth
          required
          inputProps={{ min: "0", step: "0.01", inputMode: "decimal" }}
          sx={{
            "& .MuiInputBase-root": {
              borderRadius: 3,
            },
          }}
        />

        {/* Stock Quantity */}
        <TextField
          label="Stock Quantity"
          type="text"
          value={stock}
          onChange={handleStockChange}
          fullWidth
          required
          inputProps={{ min: "0", step: "1" }}
          sx={{
            "& .MuiInputBase-root": {
              borderRadius: 3,
            },
          }}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{
            borderRadius: 3,
            padding: "10px",
            backgroundColor: "#1976d2",
            "&:hover": {
              backgroundColor: "#1565c0",
            },
          }}
          disabled={isDisabled}
        >
          Create Item
        </Button>
      </Box>
    </div>
  );
};

export default ItemCreate;
