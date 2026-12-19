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
  TextField,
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

const apiUrl = import.meta.env.VITE_API_URL;
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);
const UpdateItem: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [loadings, setLoadings] = useState(false);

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

  // Open the dialog to edit item
  const handleEditItem = (item: Item) => {
    setSelectedItem(item);
    setOpenDialog(true);
  };

  // Close the dialog
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedItem(null);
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
  // Handle update for item
  const handleUpdateItem = () => {
    setLoadings(true);
    if (selectedItem) {
      axios
        .put(`${apiUrl}/api/items/${selectedItem.id}`, selectedItem)
        .then(() => {
          setLoadings(false);
          setSnackbarMessage("Item updated successfully.");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);

          // Update items in the state
          setItems((prevItems) =>
            prevItems.map((item) =>
              item.id === selectedItem.id ? selectedItem : item,
            ),
          );
        })
        .catch((error) => {
          setLoadings(false);
          let errorMessage = "Error on updating item";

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
          handleCloseDialog();
        });
    }
  };

  // // Handle closing Snackbar
  // const handleSnackbarClose = () => {
  //   setSnackbarOpen(false);
  // };

  // Handle input changes in the modal
  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    if (selectedItem) {
      const { name, value } = event.target;
      setSelectedItem((prevItem) => ({
        ...prevItem!,
        [name]: value,
      }));
    }
  };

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
              {/* Simulating item name */}
              <Skeleton variant="text" width="80%" height={30} />
              {/* Simulating category */}
              <Skeleton variant="text" width="50%" height={25} sx={{ mt: 1 }} />
              {/* Simulating price */}
              <Skeleton variant="text" width="30%" height={25} sx={{ mt: 1 }} />
              {/* Simulating stock */}
              <Skeleton variant="text" width="40%" height={25} sx={{ mt: 1 }} />
            </CardContent>
            <CardActions sx={{ justifyContent: "flex-end", pr: 2 }}>
              {/* Simulating the edit button */}
              <Skeleton variant="rectangular" width="30%" height={36} />
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  return (
    <div>
      {" "}
      {loadings && (
        <LinearProgress
          sx={{
            height: 4,
            "& .MuiLinearProgress-bar": { backgroundColor: "red" },
          }}
        />
      )}
      <Box
        sx={{ p: 4, marginBottom: 1, bgcolor: "#f5f5f5", minHeight: "100vh" }}
      >
        <Typography
          variant="h4"
          gutterBottom
          align="center"
          color="primary"
          sx={{ marginBottom: 1 }}
        >
          Update Items
        </Typography>
        <Box sx={{ marginTop: 4 }}>
          <Grid container spacing={4}>
            {loading
              ? // Wrap skeleton in its own container
                renderSkeleton()
              : // Show skeletons while loading
                items.map((item) => (
                  <Grid item xs={12} sm={6} md={4} key={item.id}>
                    <Card
                      sx={{
                        borderRadius: "16px",
                        boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
                        transition: "transform 0.3s ease-in-out",
                        "&:hover": {
                          transform: "scale(1.03)",
                          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
                        },
                      }}
                    >
                      <CardContent>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: "bold", color: "#1a237e" }}
                        >
                          {item.itemName}
                        </Typography>
                        <Typography
                          color="textSecondary"
                          sx={{ color: "#616161" }}
                        >
                          Category: {item.category}
                        </Typography>
                        <Typography
                          sx={{ color: "#00796b", fontWeight: "bold" }}
                        >
                          Price: ₹{item.price}
                        </Typography>
                        <Typography
                          sx={{
                            color: item.stock > 0 ? "#388e3c" : "#d32f2f",
                            fontWeight: "medium",
                          }}
                        >
                          Stock: {item.stock}
                        </Typography>
                      </CardContent>
                      <CardActions sx={{ justifyContent: "flex-end", pr: 2 }}>
                        <Button
                          variant="outlined"
                          color="primary"
                          onClick={() => handleEditItem(item)}
                          sx={{
                            borderRadius: "8px",
                            textTransform: "none",
                            "&:hover": {
                              backgroundColor: "#00796b",
                              color: "#fff",
                            },
                          }}
                        >
                          Edit
                        </Button>
                      </CardActions>
                    </Card>
                  </Grid>
                ))}
          </Grid>

          {/* Edit Dialog */}
          <Dialog
            open={openDialog}
            onClose={handleCloseDialog}
            aria-labelledby="edit-item-dialog-title"
            aria-describedby="edit-item-dialog-description"
          >
            <DialogTitle
              id="edit-item-dialog-title"
              sx={{ textAlign: "center", color: "#00796b" }}
            >
              Edit Item
            </DialogTitle>
            <DialogContent>
              {selectedItem && (
                <Box
                  component="form"
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    mt: 2,
                  }}
                >
                  <TextField
                    label="Item Name"
                    name="itemName"
                    value={selectedItem.itemName}
                    onChange={handleInputChange}
                    fullWidth
                    variant="outlined"
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    label="Category"
                    name="category"
                    value={selectedItem.category}
                    onChange={handleInputChange}
                    fullWidth
                    variant="outlined"
                  />
                  <TextField
                    label="Price"
                    name="price"
                    type="number"
                    value={selectedItem.price}
                    onChange={handleInputChange}
                    fullWidth
                    variant="outlined"
                  />
                  <TextField
                    label="Stock Quantity"
                    name="stock"
                    type="number"
                    value={selectedItem.stock}
                    onChange={handleInputChange}
                    fullWidth
                    variant="outlined"
                  />
                </Box>
              )}
            </DialogContent>
            <DialogActions sx={{ justifyContent: "center" }}>
              <Button
                onClick={handleCloseDialog}
                color="secondary"
                sx={{ textTransform: "none" }}
              >
                Cancel
              </Button>
              <Button
                disabled={loadings}
                onClick={handleUpdateItem}
                color="primary"
                variant="contained"
                sx={{
                  textTransform: "none",
                  bgcolor: "#00796b",
                  "&:hover": { bgcolor: "#004d40" },
                }}
                autoFocus
              >
                Update
              </Button>
            </DialogActions>
          </Dialog>

          {/* Snackbar for success or error */}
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

export default UpdateItem;
