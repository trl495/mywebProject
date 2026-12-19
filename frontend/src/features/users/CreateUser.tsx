import React, { useState } from "react";
import {
  Snackbar,
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  TextField,
  Typography,
  LinearProgress,
} from "@mui/material";
import MuiAlert, { AlertProps } from "@mui/material/Alert";

import "./CreateUser.css";
import { useAxios } from "../../hooks/useAxios";
const apiUrl = import.meta.env.VITE_API_URL;
// import { useAxios } from "../hooks/useAxios";

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);

const CreateUser: React.FunctionComponent = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    adminRole: false,
    userRole: false,
  });
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [loading, setLoading] = useState(false);
  const axios = useAxios(); // Correctly call the hook inside the function

  // const axios = useAxios(navigate);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    // Ensure only one of the checkboxes (adminRole or userRole) can be checked at a time
    if (name === "adminRole" || name === "userRole") {
      setFormData({
        ...formData,
        adminRole: name === "adminRole" ? checked : false,
        userRole: name === "userRole" ? checked : false,
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value,
      });
    }
  };

  // const handleBackToLogin = () => {
  //   navigate("/login");
  // };

  const handleFormData = async (e: React.FormEvent) => {
    e.preventDefault();

    let role = "";
    if (formData.adminRole) {
      role = "admin";
    } else if (formData.userRole) {
      role = "user";
    }
    if (!formData.username) {
      setSnackbarMessage("Please enter username");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
    if (!formData.password) {
      setSnackbarMessage("Please password username");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
    if (!role) {
      setSnackbarMessage("Please select the role");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
    const userData = {
      username: formData.username,
      password: formData.password,
      role: role,
    };
    setIsDisabled(true);
    setLoading(true);
    axios
      .post(`${apiUrl}/api/users/create`, userData, {
        headers: {
          "Content-Type": "application/json", // Explicitly set content type
        },
        withCredentials: true, // Set credentials for the request
      })
      .then((response) => {
        setLoading(false);
        setIsDisabled(false);
        // Successfully created the user
        setSnackbarMessage("User created successfully!");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);

        // Reset form data
        setFormData({
          username: "",
          password: "",
          adminRole: false,
          userRole: false,
        });

        console.log("Successfully created the user", response);
      })
      .catch((error: any) => {
        setLoading(false);
        setIsDisabled(false);
        let errorMessage = "Error on creating User";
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
        setSnackbarMessage(errorMessage || "Error updating user");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      });
  };

  const handleSnackbarClose = () => {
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
      <Container maxWidth="sm">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            mt: { xs: 2, sm: 4 },
            p: { xs: 2, sm: 4 },
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
            backgroundColor: "white",
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            sx={{
              mb: { xs: 3, sm: 4 },
              fontWeight: "bold",
              textAlign: "center",
              color: "primary.main",
            }}
          >
            Create User
          </Typography>

          <form onSubmit={handleFormData}>
            <TextField
              label="Username"
              variant="outlined"
              fullWidth
              required
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  "&:hover fieldset": { borderColor: "primary.light" },
                  "&.Mui-focused fieldset": { borderWidth: 2 },
                },
              }}
            />

            <TextField
              label="Password"
              variant="outlined"
              fullWidth
              required
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  "&:hover fieldset": { borderColor: "primary.light" },
                  "&.Mui-focused fieldset": { borderWidth: 2 },
                },
              }}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    name="adminRole"
                    color="primary"
                    checked={formData.adminRole}
                    onChange={handleInputChange}
                  />
                }
                label="Admin Role"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    name="userRole"
                    color="primary"
                    checked={formData.userRole}
                    onChange={handleInputChange}
                  />
                }
                label="User Role"
              />
            </Box>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isDisabled}
              sx={{ py: 1.5, mb: 1, backgroundColor: "primary.main" }}
            >
              Create User
            </Button>
          </form>
        </Box>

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
      </Container>
    </div>
  );
};

export default CreateUser;
