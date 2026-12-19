import React, { useState } from "react";
import {
  Checkbox,
  Button,
  FormControlLabel,
  Snackbar,
  Box,
  Typography,
  LinearProgress,
} from "@mui/material";
import { useAxios } from "../../hooks/useAxios";
import { useNavigate } from "react-router-dom";
import MuiAlert, { AlertProps } from "@mui/material/Alert";

const LoginHandle: React.FC = () => {
  const [loginHandler, setLoginHandler] = useState<boolean>(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [loading, setLoading] = useState(false);
  const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
    function Alert(props, ref) {
      return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
    },
  );

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLoginHandler(event.target.checked);
  };

  const navigate = useNavigate();
  const axios = useAxios(navigate);
  const apiUrl = import.meta.env.VITE_API_URL;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${apiUrl}/api/login-handlers`, {
        loginCtrl: loginHandler,
        id: "3dd6166e-30e7-45fd-a9a6-6c282cfbd7ba",
      });
      setLoading(false);
      console.log("response ", response);
      setSnackbarMessage("Login handler saved successfully!");
      setSnackbarOpen(true);
      setSnackbarSeverity("success");
    } catch (error: any) {
      setLoading(false);
      let errorMessage = "Error on loginHandler";
      if (error.response) {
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
        errorMessage = "No response received from server";
      } else {
        console.error("Error message:", error.message);
        errorMessage = error.message;
      }
      setSnackbarMessage(errorMessage);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  // Function to navigate to Swagger UI

  return (
    <>
      {loading && (
        <LinearProgress
          sx={{
            height: 4,
            "& .MuiLinearProgress-bar": { backgroundColor: "red" },
          }}
        />
      )}

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh", // Full viewport height
          padding: "20px",
          backgroundColor: "#f4f6f8", // Light background color for contrast
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)", // Soft shadow for depth
          borderRadius: 4, // Rounded corners
        }}
      >
        <Typography variant="h5" component="h1" sx={{ marginBottom: 2 }}>
          Login Control
        </Typography>
        <FormControlLabel
          control={
            <Checkbox
              checked={loginHandler}
              onChange={handleCheckboxChange}
              color="primary"
            />
          }
          label="Enable Login Handler"
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          sx={{
            marginTop: "20px",
            padding: "10px 20px", // Adjusted padding for a more compact button
            borderRadius: 20, // More rounded corners for a modern look
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)", // Shadow for the button
            transition: "0.3s", // Transition effect for hover
            "&:hover": {
              boxShadow: "0 8px 12px rgba(0, 0, 0, 0.3)", // Stronger shadow on hover
            },
          }}
        >
          Submit
        </Button>
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity={snackbarSeverity}
            sx={{
              width: "100%",
              bgcolor: snackbarSeverity === "success" ? "#2e7d32" : "#c62828",
            }} // Dynamic background color
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Box>
    </>
  );
};

export default LoginHandle;
