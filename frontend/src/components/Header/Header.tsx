// Header.tsx
import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Snackbar,
  Alert,
  LinearProgress,
} from "@mui/material";
import { useAxios } from "../../hooks/useAxios";
import MenuIcon from "@mui/icons-material/Menu";
import { UseAuth } from "../../features/auth/AuthProvider";

const apiUrl = import.meta.env.VITE_API_URL;

const Header: React.FC<{ onDrawerToggle: () => void }> = ({
  onDrawerToggle,
}) => {
  const axios = useAxios();
  const [loading, setLoading] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [isDisabled, setIsDisabled] = useState(false);
  const { isAuthenticated, logout } = UseAuth(); // Extracting auth context

  const handleLogout = async () => {
    const encryptedUserID = localStorage.getItem("UserID");

    if (!encryptedUserID) {
      setSnackbarMessage("No user found to logout.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    const authData = {
      userID: encryptedUserID,
      authenticated: false,
    };
    setIsDisabled(true);
    setLoading(true);

    try {
      if (isAuthenticated) {
        const response = await axios.post(
          `${apiUrl}/api/authenticate`,
          authData,
        );
        setLoading(false);
        setIsDisabled(false);
        logout(); // Update the authentication state
        console.log("Logged out successfully:", response.data);
      }
    } catch (error: any) {
      setLoading(false);
      setIsDisabled(false);
      let errorMessage = "Error on logging out.";

      if (error.response) {
        if (error.response.data) {
          if (typeof error.response.data === "string") {
            errorMessage = error.response.data;
          } else if (error.response.data.error?.message) {
            errorMessage = error.response.data.error.message;
          } else if (error.response.data.message) {
            errorMessage = error.response.data.message;
          } else {
            errorMessage = JSON.stringify(error.response.data);
          }
        }
      } else if (error.request) {
        errorMessage = "No response received from server.";
      } else {
        console.error("Error message:", error.message);
        errorMessage = error.message;
      }

      setSnackbarMessage(errorMessage);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      console.error("Logout failed:", error);
    }
  };

  const handleCloseSnackbar = (
    _event?: React.SyntheticEvent | Event,
    reason?: string,
  ) => {
    if (reason === "clickaway") return;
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

      <AppBar position="static">
        <Toolbar variant="dense">
          <IconButton
            edge="start"
            color="inherit"
            aria-label="open drawer"
            onClick={onDrawerToggle}
            sx={{ display: { sm: "block", xl: "block", xs: "block" } }}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            sx={{
              variant: { xs: "h6", sm: "h5", md: "h4", lg: "h3", xl: "h2" },
              flexGrow: 1,
            }}
            component="div"
          >
            Mytrlapp
          </Typography>

          <Button disabled={isDisabled} color="inherit" onClick={handleLogout}>
            <Typography
              sx={{
                variant: { xs: "h6", sm: "h5", md: "h4", lg: "h3", xl: "h2" },
              }}
              component="div"
            >
              Logout
            </Typography>
          </Button>
        </Toolbar>
      </AppBar>
      {loading && (
        <LinearProgress
          sx={{
            height: 4,
            "& .MuiLinearProgress-bar": { backgroundColor: "red" },
          }}
        />
      )}
    </>
  );
};

export default Header;
