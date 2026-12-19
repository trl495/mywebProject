import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  Typography,
  CircularProgress,
  Snackbar,
  LinearProgress,
} from "@mui/material";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
import { useAxios } from "../../hooks/useAxios";

const apiUrl = import.meta.env.VITE_API_URL;

interface Country {
  id: number;
  name: string;
}

interface State {
  id: number;
  name: string;
}

interface City {
  id: number;
  name: string;
}

const mockCountries: Country[] = [
  { id: 1, name: "United States" },
  { id: 2, name: "India" },
];

const mockStates: { [countryId: number]: State[] } = {
  1: [
    { id: 1, name: "California" },
    { id: 2, name: "New York" },
  ],
  2: [
    { id: 3, name: "Maharashtra" },
    { id: 4, name: "Karnataka" },
    { id: 5, name: "Tamil Nadu" },
    { id: 6, name: "Kerala" },
    { id: 7, name: "Andhra Pradesh" },
    { id: 8, name: "Gujarat" },
  ],
};

const mockCities: { [stateId: number]: City[] } = {
  1: [
    { id: 1, name: "Los Angeles" },
    { id: 2, name: "San Francisco" },
    { id: 3, name: "San Diego" },
    { id: 4, name: "Sacramento" },
    { id: 5, name: "Fresno" },
    { id: 6, name: "Oakland" },
    { id: 7, name: "Bakersfield" },
    { id: 8, name: "Anaheim" },
    { id: 9, name: "Santa Ana" },
    { id: 10, name: "Riverside" },
  ],
  2: [
    { id: 11, name: "New York City" },
    { id: 12, name: "Buffalo" },
    { id: 13, name: "Rochester" },
    { id: 14, name: "Yonkers" },
    { id: 15, name: "Syracuse" },
    { id: 16, name: "Albany" },
    { id: 17, name: "New Rochelle" },
    { id: 18, name: "Mount Vernon" },
    { id: 19, name: "Schenectady" },
    { id: 20, name: "Utica" },
  ],
  3: [
    { id: 21, name: "Mumbai" },
    { id: 22, name: "Pune" },
    { id: 23, name: "Nagpur" },
    { id: 24, name: "Nashik" },
    { id: 25, name: "Thane" },
    { id: 26, name: "Aurangabad" },
    { id: 27, name: "Solapur" },
    { id: 28, name: "Amravati" },
    { id: 29, name: "Kolhapur" },
    { id: 30, name: "Malegaon" },
  ],
  4: [
    { id: 31, name: "Bangalore" },
    { id: 32, name: "Mysore" },
    { id: 33, name: "Hubli" },
    { id: 34, name: "Mangalore" },
    { id: 35, name: "Belgaum" },
    { id: 36, name: "Davanagere" },
    { id: 37, name: "Tumkur" },
    { id: 38, name: "Bijapur" },
    { id: 39, name: "Shimoga" },
    { id: 40, name: "Gulbarga" },
  ],
  5: [
    { id: 41, name: "Chennai" },
    { id: 42, name: "Coimbatore" },
    { id: 43, name: "Madurai" },
    { id: 44, name: "Tiruchirappalli" },
    { id: 45, name: "Salem" },
    { id: 46, name: "Tirunelveli" },
    { id: 47, name: "Erode" },
    { id: 48, name: "Vellore" },
    { id: 49, name: "Thoothukudi" },
    { id: 50, name: "Tiruppur" },
  ],
  6: [
    { id: 51, name: "Thiruvananthapuram" },
    { id: 52, name: "Kochi" },
    { id: 53, name: "Kozhikode" },
    { id: 54, name: "Kollam" },
    { id: 55, name: "Thrissur" },
    { id: 56, name: "Alappuzha" },
    { id: 57, name: "Palakkad" },
    { id: 58, name: "Kottayam" },
    { id: 59, name: "Kannur" },
    { id: 60, name: "Malappuram" },
  ],
  7: [
    { id: 61, name: "Visakhapatnam" },
    { id: 62, name: "Vijayawada" },
    { id: 63, name: "Guntur" },
    { id: 64, name: "Nellore" },
    { id: 65, name: "Kurnool" },
    { id: 66, name: "Rajahmundry" },
    { id: 67, name: "Kakinada" },
    { id: 68, name: "Tirupati" },
    { id: 69, name: "Anantapur" },
    { id: 70, name: "Eluru" },
  ],
  8: [
    { id: 71, name: "Ahmedabad" },
    { id: 72, name: "Surat" },
    { id: 73, name: "Vadodara" },
    { id: 74, name: "Rajkot" },
    { id: 75, name: "Bhavnagar" },
    { id: 76, name: "Jamnagar" },
    { id: 77, name: "Junagadh" },
    { id: 78, name: "Gandhinagar" },
    { id: 79, name: "Anand" },
    { id: 80, name: "Nadiad" },
  ],
};

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);
const CreateCustomer: React.FC = () => {
  const [customerName, setCustomerName] = useState<string>("");
  const [countries, setCountries] = useState<Country[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const [loadingCountries, setLoadingCountries] = useState<boolean>(false);
  const [loadingStates, setLoadingStates] = useState<boolean>(false);
  const [loadingCities, setLoadingCities] = useState<boolean>(false);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );

  const axios = useAxios();

  // Simulate fetching countries
  useEffect(() => {
    setLoadingCountries(true);
    setTimeout(() => {
      setCountries(mockCountries);
      setLoadingCountries(false);
    }, 1000);
  }, []);

  // Fetch states based on selected country
  useEffect(() => {
    if (selectedCountry) {
      setLoadingStates(true);
      setTimeout(() => {
        const countryId = parseInt(selectedCountry, 10);
        setStates(mockStates[countryId] || []);
        setLoadingStates(false);
      }, 1000);
    } else {
      setStates([]);
      setSelectedState("");
    }
  }, [selectedCountry]);

  // Fetch cities based on selected state
  useEffect(() => {
    if (selectedState) {
      setLoadingCities(true);
      setTimeout(() => {
        const stateId = parseInt(selectedState, 10);
        setCities(mockCities[stateId] || []);
        setLoadingCities(false);
      }, 1000);
    } else {
      setCities([]);
      setSelectedCity("");
    }
  }, [selectedState]);
  const getCountryName = (countryId: number): string | null => {
    const country = mockCountries.find((c) => c.id === countryId);
    return country ? country.name : null;
  };

  const getStateName = (stateId: number): string | null => {
    const states = mockStates[2]; // Assuming selectedCountry is 2 (India)
    const state = states.find((s) => s.id === stateId);
    return state ? state.name : null;
  };

  const getCityName = (cityId: number): string | null => {
    const stateId = parseInt(selectedState, 10);
    const cities = mockCities[stateId] || []; // Dynamically get cities based on selectedState
    const city = cities.find((c) => c.id === cityId);
    return city ? city.name : null;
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
  // Handle form submission
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    const formData = {
      customerName: customerName,
      selectedCountry: getCountryName(Number(selectedCountry)),
      selectedState: getStateName(Number(selectedState)),
      selectedCity: getCityName(Number(selectedCity)),
    };

    console.log("formData", formData); // Check the form data
    setLoading(true);
    try {
      const response = await axios.post(`${apiUrl}/api/customers`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      });
      setLoading(false);
      console.log("Response:", response.data);
      setSnackbarMessage("Customer created successfully.");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);

      // Reset form fields after successful submission
      setCustomerName("");
      setSelectedCountry("");
      setSelectedState("");
      setSelectedCity("");
    } catch (error: any) {
      setLoading(false);
      console.error("Error creating customer:", error);
      let errorMessage = "Error on creating customer";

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
      setSnackbarMessage(`${errorMessage}`);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  // Handle Snackbar close

  return (
    <>
      {" "}
      {loading && (
        <LinearProgress
          sx={{
            height: 4,
            "& .MuiLinearProgress-bar": { backgroundColor: "red" },
          }}
        />
      )}
      <Box
        component="form"
        sx={{
          maxWidth: 500,
          mx: "auto",
          p: 4,
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          bgcolor: "#fff", // Set background color to white for a clean form
          marginTop: 5,
          borderRadius: "12px", // Slightly larger radius for a modern feel
          textAlign: "center", // Center-align the content
        }}
        onSubmit={handleSubmit}
      >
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

        <Typography
          variant="h4"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#37474f", mb: 3 }}
        >
          Create Customer
        </Typography>

        <TextField
          label="Customer Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          fullWidth
          margin="normal"
          required
          sx={{
            mb: 2,
            "& label.Mui-focused": { color: "#1976d2" },
            "& .MuiOutlinedInput-root": {
              "&.Mui-focused fieldset": { borderColor: "#1976d2" },
            },
          }}
        />

        <TextField
          select
          label="Select Country"
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          fullWidth
          margin="normal"
          required
          disabled={loadingCountries || countries.length === 0}
          sx={{
            mb: 2,
          }}
        >
          {loadingCountries ? (
            <MenuItem disabled>
              <CircularProgress size={20} />
            </MenuItem>
          ) : (
            countries.map((country) => (
              <MenuItem key={country.id} value={country.id}>
                {country.name}
              </MenuItem>
            ))
          )}
        </TextField>

        <TextField
          select
          label="Select State"
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          fullWidth
          margin="normal"
          required
          disabled={!selectedCountry || loadingStates || states.length === 0}
          sx={{ mb: 2 }}
        >
          {loadingStates ? (
            <MenuItem disabled>
              <CircularProgress size={20} />
            </MenuItem>
          ) : (
            states.map((state) => (
              <MenuItem key={state.id} value={state.id}>
                {state.name}
              </MenuItem>
            ))
          )}
        </TextField>

        <TextField
          select
          label="Select City"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          fullWidth
          margin="normal"
          required
          disabled={!selectedState || loadingCities || cities.length === 0}
          sx={{ mb: 2 }}
        >
          {loadingCities ? (
            <MenuItem disabled>
              <CircularProgress size={20} />
            </MenuItem>
          ) : (
            cities.map((city) => (
              <MenuItem key={city.id} value={city.id}>
                {city.name}
              </MenuItem>
            ))
          )}
        </TextField>

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{
            bgcolor: "#1976d2", // Consistent primary button color
            "&:hover": { bgcolor: "#115293" },
            py: 1.5, // Add padding for larger button appearance
            mt: 2,
            fontWeight: "bold",
            fontSize: "1rem",
          }}
        >
          Create Customer
        </Button>
      </Box>
    </>
  );
};

export default CreateCustomer;
