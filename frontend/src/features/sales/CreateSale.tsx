import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  LinearProgress,
  Snackbar,
  TextField,
  Typography,
  Select,
  MenuItem,
  Menu,
} from "@mui/material";
import { Add, Remove, Delete, ArrowForward } from "@mui/icons-material";
import { useAxios } from "../../hooks/useAxios";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
interface Item {
  id: string;
  itemName: string;
  price: number;
  stock: number;
  quantity: number;
  saledItemAmount: number;
}

interface Customer {
  id: string;
  customerName: string;
}
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);
const apiUrl = import.meta.env.VITE_API_URL;

const CreateSale: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItems, setSelectedItems] = useState<Item[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [loading, setLoading] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [isDisabled, setIsDisabled] = useState(false);
  const axios = useAxios();
  // Dropdown Menu State
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  // Fetch customers on component load

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${apiUrl}/api/customers`)
      .then((response) => {
        setCustomers(response.data);
        // setSnackbarMessage("User updated successfully!");
        // setSnackbarSeverity("success");
        // setSnackbarOpen(true);
      })
      .catch((error) => {
        let errorMessage = "Error on loadedCustomer";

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
      })
      .finally(() => setLoading(false));
  }, []);

  // Function to handle search item
  const handleSearchItem = () => {
    if (searchTerm.trim() === "") return;
    setLoading(true);

    axios
      .get(`${apiUrl}/api/items/search`, {
        params: { keyword: searchTerm },
      })
      .then((response) => {
        const foundItems = response.data.map((item: Item) => ({
          ...item,
          quantity: 1,
        }));
        setItems(foundItems);

        if (foundItems.length === 1) {
          // Automatically add the item to saleList if only one result is found
          addItemToSaleList(foundItems[0]);
          setSearchTerm(""); // Clear the search bar
        } else {
          setAnchorEl(document.getElementById("search-input")); // Set anchor for dropdown
        }
      })
      .catch((error) => {
        let errorMessage = "Error on searching item";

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
      })
      .finally(() => setLoading(false));
  };

  const closeDropdown = () => {
    setAnchorEl(null);
  };

  const addItemToSaleList = (item: Item) => {
    setSelectedItems((prev) => {
      const existingItem = prev.find(
        (selectedItem) => selectedItem.id === item.id,
      );

      if (existingItem) {
        return prev.map((selectedItem) =>
          selectedItem.id === item.id
            ? {
                ...selectedItem,
                quantity: selectedItem.quantity + 1,
                saledItemAmount:
                  (selectedItem.quantity + 1) * selectedItem.price,
              }
            : selectedItem,
        );
      } else {
        return [...prev, { ...item, saledItemAmount: item.price }];
      }
    });

    closeDropdown(); // Close the dropdown after adding
    setSearchTerm(""); // Clear the search bar after selection
  };

  const removeItemFromSaleList = (itemId: string) => {
    setSelectedItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  // Calculate total quantity and total amount
  const totalQuantity = selectedItems.reduce(
    (acc, item) => acc + item.quantity,
    0,
  );
  const totalAmount = selectedItems.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0,
  );

  const handleSale = () => {
    if (!selectedCustomer) {
      setSnackbarMessage(
        "Please select a customer before proceeding with the sale.",
      );
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
    if (selectedItems.length === 0) {
      setSnackbarMessage("Please select item before proceeding with the sale.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    // Find the customer by ID
    const customer = customers.find((cust) => cust.id === selectedCustomer);
    if (!customer) {
      // showSnackbar("Customer not found!", "error");
      setSnackbarMessage("Customer not found!");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    // Proceed with the sale
    // showSnackbar("Sale successful!", "success");
    setIsDisabled(true);
    // Log selected items and customer name
    console.log("Selected Sale Items:", selectedItems);
    console.log("Customer Name:", customer.customerName);
    const formData = {
      saledItems: selectedItems, // Removes the id property
      customerName: customer.customerName,
      totalQuantity: totalQuantity,
      totalAmount: totalAmount,
    };

    console.log("formdata", formData);
    console.log(typeof formData);

    axios
      .post(`${apiUrl}/api/sales`, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        // Handle success
        setIsDisabled(false);
        setSnackbarMessage("Data submitted successfully!");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        console.log("Response:", response.data);
      })
      .catch((error) => {
        setIsDisabled(false);
        let errorMessage = "Error on sale"; // Default error message

        if (error.response) {
          // The server responded with an error status code
          if (error.response.data) {
            if (typeof error.response.data === "string") {
              errorMessage = error.response.data;
            } else if (typeof error.response.data === "object") {
              // Check if there is a specific 'message' field in the response
              if (error.response.data.message) {
                errorMessage = error.response.data.message; // "You do not have enough permissions to perform this action."
              } else {
                errorMessage = JSON.stringify(error.response.data); // Fallback to stringify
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

        // Set the message in Snackbar
        setSnackbarMessage(errorMessage);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);

        console.error("Error:", error);
      });

    // Reset selected items and customer after sale
    setSelectedItems([]);
    setSelectedCustomer("");
  };

  const handleCancel = () => {
    setSelectedItems([]); // Remove all items from sale list
  };

  // Handle increasing/decreasing quantity
  const updateItemQuantity = (id: string, increment: boolean) => {
    setSelectedItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: increment
                ? item.quantity + 1
                : Math.max(1, item.quantity - 1),
              saledItemAmount:
                (increment
                  ? item.quantity + 1
                  : Math.max(1, item.quantity - 1)) * item.price,
            }
          : item,
      ),
    );
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };
  const updateQuantity = (id: string, value: number) => {
    setSelectedItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: value,
              saledItemAmount: value * item.price, // Calculate saledItemAmount based on new quantity
            }
          : item,
      ),
    );
  };

  return (
    <Box p={2}>
      {/* Linear Progress while loading */}
      {loading && (
        <LinearProgress
          sx={{
            height: 4,
            "& .MuiLinearProgress-bar": { backgroundColor: "red" },
          }}
        />
      )}

      {/* Search Bar */}
      <Box display="flex" gap={2} mb={2}>
        <TextField
          id="search-input"
          label="Search Item"
          variant="outlined"
          value={searchTerm}
          placeholder="Type a  itemname and just enter"
          sx={{
            marginTop: 1,
            borderRadius: "8px", // Add rounded corners for a modern look
            boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)", // Subtle shadow
            backgroundColor: "#f9f9f9", // Light background for contrast
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: "#1976d2", // Professional blue border color
              },
              "&:hover fieldset": {
                borderColor: "#1565c0", // Darken the blue on hover
              },
              "&.Mui-focused fieldset": {
                borderColor: "#0d47a1", // Even darker blue on focus
              },
            },
          }}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            handleSearchItem;
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearchItem(); // Use onKeyDown instead of onKeyPress
          }}
          fullWidth
        />{" "}
        {/* <CustomSearchButton handleSearchItem={handleSearchItem} /> */}
        <Button
          variant="contained"
          disabled={isDisabled} // Disable button based on the state
          onClick={handleSearchItem}
          sx={{
            backgroundColor: "#1976d2", // Professional blue color for button
            "&:hover": {
              backgroundColor: "#1565c0", // Darken on hover
            },
            padding: "10px 20px", // Increase padding for a modern look
            fontSize: "1rem", // Standardize font size
            borderRadius: "8px", // Rounded corners for a modern touch
            textTransform: "none", // Disable uppercase transformation
            boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)", // Add a subtle shadow
          }}
          endIcon={<ArrowForward />} // Icon for a professional feel
        >
          Search
        </Button>
      </Box>

      {/* Dropdown Menu for Search Results */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={closeDropdown}
        slotProps={{
          paper: {
            sx: {
              width: "98%", // Make dropdown full width
              backgroundColor: "#ffffff", // Light background for the dropdown
              borderRadius: "8px", // Rounded corners
              boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)", // Subtle shadow
            },
          },
        }}
      >
        {items.length > 0 ? (
          items.map((item) => (
            <MenuItem
              key={item.id}
              onClick={() => addItemToSaleList(item)}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 15px",
                borderRadius: "8px",
                transition: "background-color 0.3s",
                "&:hover": {
                  backgroundColor: "#e3f2fd", // Light blue on hover
                },
              }}
            >
              <Typography
                variant="body1"
                sx={{
                  color: "#1976d2", // Professional blue color for text
                  fontWeight: "500", // Medium weight for prominence
                }}
              >
                {item.itemName}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#555", // Darker color for price
                  fontWeight: "400", // Regular weight
                }}
              >
                ${item.price} (click the item)
              </Typography>
            </MenuItem>
          ))
        ) : (
          <MenuItem disabled>
            <Typography>No items found.</Typography>
          </MenuItem>
        )}
      </Menu>

      {/* Customer Selection */}
      <Box mb={2}>
        <Select
          fullWidth
          value={selectedCustomer}
          onChange={(e) => setSelectedCustomer(e.target.value as string)}
          displayEmpty
          sx={{
            backgroundColor: "#ffffff", // Light background for the select
            borderRadius: "8px", // Rounded corners
            boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)", // Subtle shadow
            "& .MuiSelect-select": {
              display: "flex", // Flex display for alignment
              alignItems: "center",
              color: "#1976d2", // Professional blue color for the selected text
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#1976d2", // Border color for the select box
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#1565c0", // Darker blue on hover
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#0d47a1", // Even darker blue when focused
            },
          }}
          inputProps={{ "aria-label": "Select Customer" }} // Accessibility label
        >
          <MenuItem value="" disabled>
            <Typography
              variant="body1"
              sx={{ color: "#888", fontWeight: "400" }}
            >
              Select Customer
            </Typography>
          </MenuItem>
          {customers.map((customer) => (
            <MenuItem key={customer.id} value={customer.id}>
              <Typography
                variant="body1"
                sx={{ color: "#1976d2", fontWeight: "500" }}
              >
                {customer.customerName}
              </Typography>
            </MenuItem>
          ))}
        </Select>
      </Box>

      {/* Sale List */}
      <Box mt={4}>
        <Typography variant="h5" sx={{ textAlign: "center", marginBottom: 2 }}>
          Sale List
        </Typography>
        {selectedItems.map((item) => (
          <Card
            key={item.id}
            variant="outlined"
            sx={{
              mb: 2,
              boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)", // Add shadow here
              transition: "0.3s", // Smooth transition for shadow changes
              "&:hover": {
                boxShadow: "0px 6px 12px rgba(0, 0, 0, 0.2)", // Slightly deeper shadow on hover
                bgcolor: "#f0f0f0", // Subtle background change on hover
              },
            }}
          >
            <CardContent
              sx={{
                padding: "16px",
                bgcolor: "#f9f9f9",
                borderRadius: "8px",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
              }}
            >
              {/* Heading for First Row */}
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                sx={{ fontWeight: "bold", mb: 2 }}
              >
                <Typography
                  sx={{ fontWeight: "bold", color: "#333", fontSize: "16px" }}
                >
                  Item Name
                </Typography>
                <Typography
                  sx={{ fontWeight: "bold", color: "#333", fontSize: "16px" }}
                >
                  Price
                </Typography>
                <Typography
                  sx={{ fontWeight: "bold", color: "#333", fontSize: "16px" }}
                >
                  Stock
                </Typography>
                <Typography
                  sx={{ fontWeight: "bold", color: "#333", fontSize: "16px" }}
                >
                  Amount
                </Typography>
              </Box>

              {/* First Row: Item Name, Price, and Stock */}
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2 }} // Added margin bottom for spacing
              >
                <Typography sx={{ color: "#555", fontSize: "14px" }}>
                  {item.itemName}
                </Typography>
                <Typography
                  sx={{
                    textAlign: "center",
                    color: "#1976d2",
                    fontSize: "14px",
                  }}
                >
                  ${item.price.toFixed(2)}
                </Typography>
                <Typography sx={{ color: "#555", fontSize: "14px" }}>
                  ({item.stock})
                </Typography>
                <Typography sx={{ color: "#1976d2", fontSize: "14px" }}>
                  ${item.saledItemAmount.toFixed(2)}
                </Typography>
              </Box>

              {/* Quantity Label */}
              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                mt={1}
                mb={1}
              >
                <Typography
                  sx={{
                    fontWeight: "bold",
                    textAlign: "center",
                    color: "#333",
                    fontSize: "16px",
                  }}
                >
                  Quantity
                </Typography>
              </Box>

              {/* Second Row: Quantity Controls */}
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mt={2}
                sx={{ mb: 2 }} // Added margin bottom for spacing
              >
                <IconButton
                  onClick={() => updateItemQuantity(item.id, false)}
                  sx={{
                    color: "red",
                    width: "40px",
                    height: "40px",
                    borderRadius: "8px", // Slightly rounded corners
                    border: "1px solid red",
                    "&:hover": {
                      backgroundColor: "rgba(255, 0, 0, 0.1)", // Light red on hover
                    },
                  }}
                >
                  <Remove />
                </IconButton>

                <TextField
                  variant="outlined"
                  size="small"
                  value={item.quantity}
                  onChange={(e) => {
                    const value = Math.max(0, Number(e.target.value));
                    if (!isNaN(value) && value >= 0) {
                      updateQuantity(item.id, value);
                    }
                  }}
                  sx={{
                    width: {
                      xs: "150px",
                      sm: "300px",
                      md: "400px",
                      lg: "500px",
                      xl: "800px",
                    },
                    textAlign: "center",
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "#1976d2", // Border color
                      },
                      "&:hover fieldset": {
                        borderColor: "#1565c0", // Darker blue on hover
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#0d47a1", // Darker blue when focused
                      },
                    },
                  }}
                  inputProps={{ "aria-label": "Item Quantity" }} // Accessibility label
                />

                <IconButton
                  onClick={() => updateItemQuantity(item.id, true)}
                  sx={{
                    color: "blue",
                    width: "40px",
                    height: "40px",
                    borderRadius: "8px", // Slightly rounded corners
                    border: "1px solid blue",
                    "&:hover": {
                      backgroundColor: "rgba(0, 0, 255, 0.1)", // Light blue on hover
                    },
                  }}
                >
                  <Add />
                </IconButton>

                <IconButton
                  onClick={() => removeItemFromSaleList(item.id)}
                  sx={{
                    color: "red",
                    "&:hover": {
                      backgroundColor: "rgba(255, 0, 0, 0.1)", // Light red on hover
                    },
                  }}
                >
                  <Delete />
                </IconButton>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Sale Summary */}
      {/* Sale Summary */}
      <Box
        mt={4}
        sx={{
          padding: 3,
          borderRadius: "8px",
          bgcolor: "#f0f4f8",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Typography variant="h4" fontWeight="bold" color="#333">
          Sale Summary
        </Typography>
        <Typography sx={{ color: "#555", mt: 1 }}>
          Total Items: {selectedItems.length}
        </Typography>
        <Typography sx={{ color: "#555" }}>
          Total Quantity: {totalQuantity}
        </Typography>
        <Typography sx={{ color: "#1976d2", fontWeight: "bold", mt: 1 }}>
          Total Amount: ${totalAmount.toFixed(2)}
        </Typography>

        <Box display="flex" justifyContent="space-between" mt={3}>
          <Button
            variant="contained"
            color="error"
            onClick={handleCancel}
            fullWidth
            sx={{
              marginRight: 2,
              borderRadius: "8px",
              bgcolor: "#ff5252", // Brighter red
              color: "#fff",
              boxShadow: "0px 4px 10px rgba(255, 82, 82, 0.4)", // Adds shadow for lift
              "&:hover": {
                bgcolor: "#ff1744", // Even brighter on hover
                boxShadow: "0px 6px 12px rgba(255, 23, 68, 0.6)", // Stronger shadow on hover
              },
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="success"
            disabled={isDisabled} // Disable button based on the state
            onClick={handleSale}
            fullWidth
            sx={{
              borderRadius: "8px",
              bgcolor: "#4caf50", // Brighter green
              color: "#fff",
              boxShadow: "0px 4px 10px rgba(76, 175, 80, 0.4)", // Adds shadow for lift
              "&:hover": {
                bgcolor: "#388e3c", // Brighter on hover
                boxShadow: "0px 6px 12px rgba(56, 142, 60, 0.6)", // Stronger shadow on hover
              },
            }}
          >
            Sale
          </Button>
        </Box>
      </Box>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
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

export default CreateSale;
