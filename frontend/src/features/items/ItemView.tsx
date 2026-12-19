import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Skeleton,
  CardActions,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Snackbar,
} from "@mui/material";
import { useAxios } from "../../hooks/useAxios";
import MuiAlert, { AlertProps } from "@mui/material/Alert";

interface Item {
  id: number;
  itemName: string;
  category: string;
  price: number;
  stock: number;
}

interface Category {
  name: string;
  img: string;
}

const categories: Category[] = [
  { name: "Mobile", img: "mobileImg" },
  { name: "Pendrive", img: "pendriveImg" },
  { name: "Laptop", img: "latopImg" },
  { name: "Earphone", img: "bluetoothImg" },
  { name: "Tab", img: "tabImg" },
  { name: "Printer", img: "printerImg" },
  { name: "SysGadget", img: "SysGadgetImg" },
  { name: "Modem", img: "modemImg" },
];

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);

const apiUrl = import.meta.env.VITE_API_URL;

const ViewItem: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [category, setCategory] = useState<string>("");
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [isDisabled, setIsDisabled] = useState(false);
  const axios = useAxios();

  // Function to fetch all items
  const fetchAllItems = () => {
    setIsDisabled(true);
    setLoading(true);
    axios
      .get(`${apiUrl}/api/items`, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        setIsDisabled(false);
        setItems(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setIsDisabled(false);
        setLoading(false);
        let errorMessage = "Error on loading items";
        if (error.response) {
          if (error.response.data) {
            if (typeof error.response.data === "string") {
              errorMessage = error.response.data;
            } else if (typeof error.response.data === "object") {
              errorMessage =
                error.response.data.message ||
                JSON.stringify(error.response.data);
            }
          }
        } else if (error.request) {
          errorMessage = "No response received from server";
        } else {
          errorMessage = error.message;
        }
        setSnackbarMessage(errorMessage);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      });
  };

  // Function to fetch items by category
  const fetchByCategory = () => {
    setIsDisabled(true);
    setLoading(true);
    axios
      .get(`${apiUrl}/api/items/search/category/${category}`, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        setIsDisabled(false);
        setItems(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setIsDisabled(false);
        let errorMessage = "Error on searching fetchByCategory based item ";
        if (error.response) {
          errorMessage =
            error.response.data.message || JSON.stringify(error.response.data);
        } else if (error.request) {
          errorMessage = "No response received from server";
        } else {
          errorMessage = error.message;
        }
        setSnackbarMessage(errorMessage);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        setLoading(false);
      });
  };

  // Close the Snackbar
  const handleCloseSnackbar = () => {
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
          "& .MuiAlert-filledSuccess": { backgroundColor: "#2e7d32" },
          "& .MuiAlert-filledError": { backgroundColor: "#c62828" },
          "& .MuiAlert-message": { color: "#fff" },
          "& .MuiAlert-icon": { color: "#fff" },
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

      <Box sx={{ p: 2 }}>
        {/* Category selection and buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 2,
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
          }}
        >
          <FormControl
            sx={{ minWidth: 250, mb: { xs: 2, sm: 0 }, mr: { sm: 2 } }}
          >
            <InputLabel>Select Category</InputLabel>
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              label="Select Category"
              variant="outlined"
            >
              {categories.map((cat) => (
                <MenuItem key={cat.name} value={cat.name}>
                  {cat.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="contained"
            sx={{
              mb: { xs: 2, sm: 0 },
              mr: { sm: 2 },
              width: { xs: "100%", sm: "auto" },
            }}
            disabled={isDisabled}
            onClick={fetchByCategory}
            color="primary"
          >
            Fetch by Category
          </Button>

          <Button
            variant="outlined"
            sx={{ width: { xs: "100%", sm: "auto" } }}
            color="secondary"
            disabled={isDisabled}
            onClick={fetchAllItems}
          >
            Fetch All
          </Button>
        </Box>

        {/* Loading and Items Grid */}
        <Grid container spacing={2}>
          {loading ? (
            Array.from(new Array(6)).map((_, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    borderRadius: "16px",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                    p: 2,
                  }}
                >
                  <Skeleton variant="rectangular" height={140} />
                  <CardContent sx={{ textAlign: "center" }}>
                    <Skeleton width="80%" />
                    <Skeleton width="60%" />
                    <Skeleton width="40%" />
                    <Skeleton width="30%" />
                  </CardContent>
                  <CardActions sx={{ justifyContent: "center" }}>
                    <Skeleton width="30%" height={40} />
                  </CardActions>
                </Card>
              </Grid>
            ))
          ) : items.length > 0 ? (
            items.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <Card
                  sx={{
                    borderRadius: "16px",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                    p: 2,
                    "&:hover": {
                      transform: "scale(1.05)",
                      boxShadow: "0 6px 16px rgba(0, 0, 0, 0.2)",
                    },
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: "bold", mb: 1, color: "#1a237e" }}
                    >
                      {item.itemName}
                    </Typography>
                    <Typography
                      color="textSecondary"
                      sx={{ mb: 1, color: "#757575" }}
                    >
                      Category: {item.category}
                    </Typography>
                    <Typography sx={{ mb: 1, color: "#4caf50" }}>
                      Price: ₹{item.price}
                    </Typography>
                    <Typography
                      sx={{
                        mb: 1,
                        color: item.stock > 0 ? "#388e3c" : "#d32f2f",
                      }}
                    >
                      Stock: {item.stock}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: "center", pb: 2 }}>
                    <Button
                      size="small"
                      variant="contained"
                      sx={{
                        borderRadius: "12px",
                        backgroundColor: "#1a73e8",
                        color: "#fff",
                      }}
                      color="primary"
                    >
                      View Details
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Typography variant="h6" align="center" sx={{ mt: 4 }}>
                No item Data Available. Please select a category or click
                "fetchAll"
              </Typography>
            </Grid>
          )}
        </Grid>
      </Box>
    </>
  );
};

export default ViewItem;
