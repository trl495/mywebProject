import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Grid,
  Modal,
  Snackbar,
  TextField,
  Typography,
  Skeleton,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  LinearProgress,
} from "@mui/material";

import { SelectChangeEvent } from "@mui/material";
import { useAxios } from "../../hooks/useAxios";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
// Define the types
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
const UpdatedCustomer: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadings, setLoadings] = useState(false);

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  const axios = useAxios();
  // Fetch customers when the component loads
  useEffect(() => {
    axios
      .get(`${apiUrl}/api/customers`)
      .then((response) => {
        setCustomers(response.data);
        setLoading(false);
        console.log("response", response.data);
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
      });
  }, []);

  // Handle Snackbar Close
  const handleCloseSnackbar = (
    _event?: React.SyntheticEvent | Event,
    reason?: string,
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };
  // Open Modal with selected customer data
  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  // Handle input change for TextField
  const handleTextFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    if (selectedCustomer) {
      setSelectedCustomer({
        ...selectedCustomer,
        [name]: value,
      });
    }
  };

  // Handle select change
  const handleSelectChange = (e: SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    if (selectedCustomer) {
      setSelectedCustomer({
        ...selectedCustomer,
        [name]: value,
      });
    }
  };

  // Handle Update API call
  const handleUpdate = () => {
    if (selectedCustomer) {
      setIsUpdating(true);
      setLoadings(true);
      axios
        .put(`${apiUrl}/api/customers/${selectedCustomer.id}`, selectedCustomer)
        .then(() => {
          setLoadings(false);
          setSnackbarSeverity("success");
          setSnackbarMessage("Customer updated successfully!");
          setSnackbarOpen(true);
          setIsModalOpen(false);
        })
        .catch((error) => {
          setLoadings(false);
          let errorMessage = "Error on update Customer";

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
        .finally(() => {
          setIsUpdating(false);
        });
    }
  };

  // Close Modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCustomer(null);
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

      <Box sx={{ padding: 2 }}>
        <Typography variant="h4" gutterBottom>
          Updated Customer
        </Typography>

        {/* Show loading skeleton or customer grid */}
        {loading ? (
          <Grid container spacing={2}>
            {[1, 2, 3, 4, 5].map((skeletonItem) => (
              <Grid item xs={12} sm={6} md={4} key={skeletonItem}>
                <Skeleton variant="rectangular" width="100%" height={200} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Grid container spacing={2}>
            {customers.map((customer) => (
              <Grid item xs={12} sm={6} md={4} key={customer.id}>
                <Card
                  sx={{
                    boxShadow: 3,
                    borderRadius: 3,
                    transition: "0.3s",
                    "&:hover": { boxShadow: 6 },
                  }}
                >
                  <CardContent>
                    <Typography variant="h6" sx={{ color: "#2e7d32" }}>
                      {customer.customerName}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#616161" }}>
                      {customer.selectedCountry}, {customer.selectedState},{" "}
                      {customer.selectedCity}
                    </Typography>
                  </CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      padding: 2,
                    }}
                  >
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() => handleEdit(customer)}
                    >
                      Edit
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Edit Modal */}
        <Modal
          open={isModalOpen}
          onClose={handleCloseModal}
          aria-labelledby="edit-customer-modal"
          aria-describedby="edit-customer-form"
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: { xs: 300, sm: 400, md: 500, lg: 600, xl: 700 },
              bgcolor: "background.paper",
              boxShadow: 24,
              borderRadius: 2,
              p: 4,
            }}
          >
            {selectedCustomer && (
              <>
                <Typography variant="h6">Edit Customer</Typography>
                <TextField
                  fullWidth
                  label="Customer Name"
                  name="customerName"
                  value={selectedCustomer.customerName}
                  onChange={handleTextFieldChange}
                  sx={{ mt: 2 }}
                />
                <FormControl fullWidth sx={{ mt: 2 }}>
                  <InputLabel>Country</InputLabel>
                  <Select
                    name="selectedCountry"
                    value={selectedCustomer.selectedCountry}
                    onChange={handleSelectChange}
                    label="Country"
                    variant="outlined"
                  >
                    <MenuItem value="USA">USA</MenuItem>
                    <MenuItem value="India">India</MenuItem>
                  </Select>
                </FormControl>

                <FormControl fullWidth sx={{ mt: 2 }}>
                  <InputLabel>State</InputLabel>
                  <Select
                    name="selectedState"
                    value={selectedCustomer.selectedState}
                    onChange={handleSelectChange}
                    label="State"
                    variant="outlined"
                  >
                    <MenuItem value="Maharashtra">Maharashtra</MenuItem>
                    <MenuItem value="Karnataka">Karnataka</MenuItem>
                    <MenuItem value="Tamil Nadu">Tamil Nadu</MenuItem>
                    <MenuItem value="Kerala">Kerala</MenuItem>
                    <MenuItem value="Andhra Pradesh">Andhra Pradesh</MenuItem>
                    <MenuItem value="Gujarat">Gujarat</MenuItem>
                    <MenuItem value="California">California</MenuItem>
                    <MenuItem value="Texas">Texas</MenuItem>
                  </Select>
                </FormControl>

                <FormControl fullWidth sx={{ mt: 2 }}>
                  <InputLabel>City</InputLabel>
                  <Select
                    name="selectedCity"
                    value={selectedCustomer.selectedCity}
                    onChange={handleSelectChange}
                    label="City"
                    variant="outlined"
                  >
                    <MenuItem value="Los Angeles">Los Angeles</MenuItem>
                    <MenuItem value="San Francisco">San Francisco</MenuItem>
                    <MenuItem value="San Diego">San Diego</MenuItem>
                    <MenuItem value="Sacramento">Sacramento</MenuItem>
                    <MenuItem value="Fresno">Fresno</MenuItem>
                    <MenuItem value="Oakland">Oakland</MenuItem>
                    <MenuItem value="Bakersfield">Bakersfield</MenuItem>
                    <MenuItem value="Anaheim">Anaheim</MenuItem>
                    <MenuItem value="Santa Ana">Santa Ana</MenuItem>
                    <MenuItem value="Riverside">Riverside</MenuItem>
                    <MenuItem value="New York City">New York City</MenuItem>
                    <MenuItem value="Buffalo">Buffalo</MenuItem>
                    <MenuItem value="Rochester">Rochester</MenuItem>
                    <MenuItem value="Yonkers">Yonkers</MenuItem>
                    <MenuItem value="Syracuse">Syracuse</MenuItem>
                    <MenuItem value="Albany">Albany</MenuItem>
                    <MenuItem value="New Rochelle">New Rochelle</MenuItem>
                    <MenuItem value="Mount Vernon">Mount Vernon</MenuItem>
                    <MenuItem value="Schenectady">Schenectady</MenuItem>
                    <MenuItem value="Utica">Utica</MenuItem>
                    <MenuItem value="Mumbai">Mumbai</MenuItem>
                    <MenuItem value="Pune">Pune</MenuItem>
                    <MenuItem value="Nagpur">Nagpur</MenuItem>
                    <MenuItem value="Nashik">Nashik</MenuItem>
                    <MenuItem value="Thane">Thane</MenuItem>
                    <MenuItem value="Aurangabad">Aurangabad</MenuItem>
                    <MenuItem value="Solapur">Solapur</MenuItem>
                    <MenuItem value="Amravati">Amravati</MenuItem>
                    <MenuItem value="Kolhapur">Kolhapur</MenuItem>
                    <MenuItem value="Malegaon">Malegaon</MenuItem>
                    <MenuItem value="Bangalore">Bangalore</MenuItem>
                    <MenuItem value="Mysore">Mysore</MenuItem>
                    <MenuItem value="Hubli">Hubli</MenuItem>
                    <MenuItem value="Mangalore">Mangalore</MenuItem>
                    <MenuItem value="Belgaum">Belgaum</MenuItem>
                    <MenuItem value="Davanagere">Davanagere</MenuItem>
                    <MenuItem value="Tumkur">Tumkur</MenuItem>
                    <MenuItem value="Bijapur">Bijapur</MenuItem>
                    <MenuItem value="Shimoga">Shimoga</MenuItem>
                    <MenuItem value="Gulbarga">Gulbarga</MenuItem>
                    <MenuItem value="Chennai">Chennai</MenuItem>
                    <MenuItem value="Coimbatore">Coimbatore</MenuItem>
                    <MenuItem value="Madurai">Madurai</MenuItem>
                    <MenuItem value="Tiruchirappalli">Tiruchirappalli</MenuItem>
                    <MenuItem value="Salem">Salem</MenuItem>
                    <MenuItem value="Tirunelveli">Tirunelveli</MenuItem>{" "}
                    {/* Already requested */}
                    <MenuItem value="Erode">Erode</MenuItem>
                    <MenuItem value="Vellore">Vellore</MenuItem>
                    <MenuItem value="Thoothukudi">Thoothukudi</MenuItem>
                    <MenuItem value="Tiruppur">Tiruppur</MenuItem>
                    <MenuItem value="Thiruvananthapuram">
                      Thiruvananthapuram
                    </MenuItem>
                    <MenuItem value="Kochi">Kochi</MenuItem>
                    <MenuItem value="Kozhikode">Kozhikode</MenuItem>
                    <MenuItem value="Kollam">Kollam</MenuItem>
                    <MenuItem value="Thrissur">Thrissur</MenuItem>
                    <MenuItem value="Alappuzha">Alappuzha</MenuItem>
                    <MenuItem value="Palakkad">Palakkad</MenuItem>
                    <MenuItem value="Kottayam">Kottayam</MenuItem>
                    <MenuItem value="Kannur">Kannur</MenuItem>
                    <MenuItem value="Malappuram">Malappuram</MenuItem>
                    <MenuItem value="Visakhapatnam">Visakhapatnam</MenuItem>
                    <MenuItem value="Vijayawada">Vijayawada</MenuItem>
                    <MenuItem value="Guntur">Guntur</MenuItem>
                    <MenuItem value="Nellore">Nellore</MenuItem>
                    <MenuItem value="Kurnool">Kurnool</MenuItem>
                    <MenuItem value="Rajahmundry">Rajahmundry</MenuItem>
                    <MenuItem value="Kakinada">Kakinada</MenuItem>
                    <MenuItem value="Tirupati">Tirupati</MenuItem>
                    <MenuItem value="Anantapur">Anantapur</MenuItem>
                    <MenuItem value="Eluru">Eluru</MenuItem>
                    <MenuItem value="Ahmedabad">Ahmedabad</MenuItem>
                    <MenuItem value="Surat">Surat</MenuItem>
                    <MenuItem value="Vadodara">Vadodara</MenuItem>
                    <MenuItem value="Rajkot">Rajkot</MenuItem>
                    <MenuItem value="Bhavnagar">Bhavnagar</MenuItem>
                    <MenuItem value="Jamnagar">Jamnagar</MenuItem>
                    <MenuItem value="Junagadh">Junagadh</MenuItem>
                    <MenuItem value="Gandhinagar">Gandhinagar</MenuItem>
                    <MenuItem value="Anand">Anand</MenuItem>
                    <MenuItem value="Nadiad">Nadiad</MenuItem>
                  </Select>
                </FormControl>

                <Box
                  sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}
                >
                  <Button onClick={handleCloseModal} sx={{ mr: 2 }}>
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleUpdate}
                    disabled={isUpdating}
                  >
                    {isUpdating ? <CircularProgress size={24} /> : "Update"}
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
    </>
  );
};

export default UpdatedCustomer;
