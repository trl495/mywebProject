import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  CardActions,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Skeleton,
  LinearProgress,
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
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);
const apiUrl = import.meta.env.VITE_API_URL;

const ItemDelete: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadings, setLoadings] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const axios = useAxios();

  // Fetch all items on component load
  useEffect(() => {
    axios
      .get(`${apiUrl}/api/items`, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        setItems(response.data);
        setLoading(false);
      })
      .catch((error) => {
        let errorMessage = "Error on loading item";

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
        setLoading(false);
        setSnackbarMessage(errorMessage);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      });
  }, [axios]);

  // Open the dialog to confirm delete
  const handleOpenDialog = (id: number) => {
    setSelectedItemId(id);
    setOpenDialog(true);
  };

  // Close the dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedItemId(null);
  };

  // Handle item deletion
  const handleDelete = () => {
    if (selectedItemId !== null) {
      setLoadings(true);
      setIsDisabled(true);

      axios
        .delete(`${apiUrl}/api/items/${selectedItemId}`)
        .then(() => {
          setLoadings(false);
          setIsDisabled(false);

          setItems((prevItems) =>
            prevItems.filter((item) => item.id !== selectedItemId),
          );
          setSnackbarMessage("Item deleted successfully.");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);
        })
        .catch((error) => {
          setLoadings(false);
          setIsDisabled(false);
          let errorMessage = "Error on deleting item";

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
          setLoading(false);
          setSnackbarMessage(errorMessage);
          setSnackbarSeverity("error");
          setSnackbarOpen(true);
        })
        .finally(() => {
          setOpenDialog(false);
          setSelectedItemId(null);
        });
    }
  };

  // Handle closing Snackbar
  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  // Skeleton loader for cards
  const renderSkeleton = () => (
    <Grid container spacing={4}>
      {[1, 2, 3, 4, 5, 6].map((skeleton) => (
        <Grid item xs={12} sm={6} md={4} key={skeleton}>
          <Card
            sx={{
              borderRadius: "16px",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
            }}
          >
            <CardContent>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="80%" />
              <Skeleton variant="text" width="40%" />
              <Skeleton variant="text" width="50%" />
            </CardContent>
            <CardActions>
              <Skeleton variant="rectangular" width="30%" height={36} />
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <div>
      {loadings && (
        <LinearProgress
          sx={{
            height: 4,
            "& .MuiLinearProgress-bar": { backgroundColor: "red" },
          }}
        />
      )}
      <Box sx={{ p: 4, bgcolor: "#f4f6f8", minHeight: "100vh" }}>
        <Typography
          variant="h4"
          gutterBottom
          align="center"
          color="primary"
          sx={{ fontWeight: "bold" }}
        >
          Manage Items
        </Typography>
        <Box sx={{ marginTop: 4 }}>
          <Grid container spacing={4}>
            {loading
              ? renderSkeleton() // Show skeletons while loading
              : items.map((item) => (
                  <Grid item xs={12} sm={6} md={4} key={item.id}>
                    <Card
                      sx={{
                        borderRadius: "12px",
                        boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                        transition: "transform 0.3s ease-in-out",
                        backgroundColor: "#ffffff",
                        "&:hover": {
                          transform: "scale(1.03)",
                          boxShadow: "0 10px 20px rgba(0, 0, 0, 0.15)",
                        },
                      }}
                    >
                      <CardContent>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: "600", color: "#37474f" }}
                        >
                          {item.itemName}
                        </Typography>
                        <Typography sx={{ color: "#607d8b", mb: 1 }}>
                          Category: {item.category}
                        </Typography>
                        <Typography
                          sx={{ color: "#00796b", fontWeight: "500" }}
                        >
                          Price: ₹{item.price}
                        </Typography>
                        <Typography
                          sx={{
                            color: item.stock > 0 ? "#388e3c" : "#d32f2f",
                            fontWeight: "500",
                          }}
                        >
                          Stock: {item.stock}
                        </Typography>
                      </CardContent>
                      <CardActions sx={{ justifyContent: "flex-end", pr: 2 }}>
                        <Button
                          variant="outlined"
                          color="error"
                          onClick={() => handleOpenDialog(item.id)}
                          sx={{
                            borderRadius: "8px",
                            textTransform: "none",
                            "&:hover": {
                              backgroundColor: "#d32f2f",
                              color: "#fff",
                            },
                          }}
                        >
                          Delete
                        </Button>
                      </CardActions>
                    </Card>
                  </Grid>
                ))}
          </Grid>

          {/* Confirmation Dialog */}
          <Dialog
            open={openDialog}
            onClose={handleCloseDialog}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle
              id="alert-dialog-title"
              sx={{ textAlign: "center", color: "#d32f2f", fontWeight: "bold" }}
            >
              Delete Item
            </DialogTitle>
            <DialogContent>
              <Typography sx={{ textAlign: "center", color: "#607d8b", mb: 2 }}>
                Are you sure you want to delete this item?
              </Typography>
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center" }}>
              <Button
                onClick={handleCloseDialog}
                color="primary"
                sx={{ textTransform: "none" }}
              >
                Cancel
              </Button>
              <Button
                disabled={isDisabled} // Disable button based on the state
                onClick={handleDelete}
                color="error"
                variant="contained"
                sx={{
                  textTransform: "none",
                  bgcolor: "#d32f2f",
                  "&:hover": { bgcolor: "#b71c1c" },
                }}
                autoFocus
              >
                Confirm
              </Button>
            </DialogActions>
          </Dialog>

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
      </Box>
    </div>
  );
};

export default ItemDelete;
