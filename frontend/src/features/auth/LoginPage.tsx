import React, { useEffect, useState } from "react";
import {
  Alert as MuiAlert,
  Box,
  Button,
  LinearProgress,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { UseAuth } from "./AuthProvider";
import { useLocation } from "react-router-dom";

const Alert = React.forwardRef(function Alert(props: any, ref: any) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const LoginPage: React.FunctionComponent = () => {
  const location = useLocation();
  const { login, login1, login2, login3 } = UseAuth();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const login1Username = import.meta.env.VITE_LOGIN1_USERNAME;
  const login1Userpassword = import.meta.env.VITE_LOGIN1_PASSWORD;
  const login2Username = import.meta.env.VITE_LOGIN2_USERNAME;
  const login2Userpassword = import.meta.env.VITE_LOGIN2_PASSWORD;
  const login3Username = import.meta.env.VITE_LOGIN3_USERNAME;
  const login3Userpassword = import.meta.env.VITE_LOGIN3_PASSWORD;
  const [loading, setLoading] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [clickCount, setClickCount] = useState(0);
  const [isDisabled, setIsDisabled] = useState(false);
  useEffect(() => {
    if (snackbarOpen) {
      const timer = setTimeout(() => {
        setSnackbarOpen(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [snackbarOpen]);

  useEffect(() => {
    const message = location.state?.message;
    if (message) {
      setSnackbarMessage(message);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  }, []);
  // Disable button after 3 clicks and enable it after 5 minutes
  useEffect(() => {
    if (clickCount >= 3) {
      setIsDisabled(true);
      const timer = setTimeout(() => {
        setClickCount(0); // Reset click count
        setIsDisabled(false); // Re-enable button after 5 minutes
      }, 300000); // 5 minutes in milliseconds (5 * 60 * 1000 = 300000)

      return () => clearTimeout(timer); // Clear timeout if component unmounts
    }
  }, [clickCount]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setClickCount((prev) => prev + 1);
    setLoading(true);
    setIsDisabled(true);
    try {
      await login(formData.username, formData.password);
      setSnackbarMessage("Login successful!");
      setSnackbarSeverity("success");
      setFormData({ username: "", password: "" });
    } catch (error: any) {
      setIsDisabled(false);
      let errorMessage = "Error on login ";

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
    } finally {
      setLoading(false);
      setSnackbarOpen(true);
    }
  };
  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };
  // Define the login functions
  const Userlogin1 = async () => {
    console.log("Login function 1 executed");
    console.log(import.meta.env.VITE_API_URL);
    setLoading(true);
    setIsDisabled(true);
    try {
      await login1("venkat11", "trlvsk2k1");
      setSnackbarMessage("Login successful!");
      setSnackbarSeverity("success");
      setFormData({ username: "", password: "" });
    } catch (error: any) {
      setIsDisabled(false);
      let errorMessage = "Error on login ";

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
    } finally {
      setLoading(false);
      setSnackbarOpen(true);
    }

    // Add your login logic here
  };

  const Userlogin2 = async () => {
    console.log("Login function 2 executed");
    console.log("Login function 1 executed");

    setLoading(true);
    setIsDisabled(true);
    try {
      await login2(login2Username, login2Userpassword);
      setSnackbarMessage("Login successful!");
      setSnackbarSeverity("success");
      setFormData({ username: "", password: "" });
    } catch (error: any) {
      setIsDisabled(false);
      let errorMessage = "Error on login ";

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
    } finally {
      setLoading(false);
      setSnackbarOpen(true);
    }

    // Add your login logic here
    // Add your login logic here
  };

  const Userlogin3 = async () => {
    setLoading(true);
    setIsDisabled(true);
    try {
      await login3(login3Username, login3Userpassword);
      setSnackbarMessage("Login successful!");
      setSnackbarSeverity("success");
      setFormData({ username: "", password: "" });
    } catch (error: any) {
      setIsDisabled(false);
      let errorMessage = "Error on login ";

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
    } finally {
      setLoading(false);
      setSnackbarOpen(true);
    }
  };
  // Map numbers to corresponding login functions
  const loginFunctions = [Userlogin1, Userlogin2, Userlogin3];

  return (
    <div style={{ margin: 0, padding: 0 }}>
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
          justifyContent: "center",
          alignItems: "center",
          height: {
            xl: "100vh",
            xs: "620px",
          },
          flexDirection: { xs: "column", md: "row" },
          padding: { xs: 2, sm: 3, md: 4 },
          marginTop: { xs: -2 }, // Adjust this value to reduce top space on mobile
        }}
      >
        {/* Admin Login Box */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: { xs: "85vw", sm: "70vw", md: "40vw" },
            padding: { xs: 2, md: 5 },
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            borderRadius: "10px",
            boxShadow: "0px 0px 19px rgba(0,0,0,0.1)",
            marginBottom: { xs: 2, md: 0 },
            marginRight: { md: 2 },
          }}
        >
          <Typography
            variant="h4"
            sx={{
              marginBottom: 2,
              fontWeight: "bold",
              textAlign: "center",
              fontSize: { xs: "1.5rem", md: "2rem" },
            }}
          >
            Admin Login
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              label="Username"
              variant="outlined"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
              required
              sx={{
                marginBottom: { xs: 2 },
                width: "100%",
              }}
            />
            <TextField
              label="Password"
              type="password"
              variant="outlined"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
              sx={{
                marginBottom: { xs: 3 },
                width: "100%",
              }}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={isDisabled} // Disable button based on the state
              sx={{
                width: "100%",
                paddingY: 1.5,
                marginBottom: { xs: 2 },
              }}
            >
              Sign In
            </Button>
          </form>
        </Box>

        {/* User Login Box */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: { xs: "85vw", sm: "70vw", md: "40vw" },
            padding: { xs: 2, md: 5 },
            backgroundColor: "rgba(255,255,255,0.9)",
            borderRadius: "10px",
            boxShadow: "0px 0px 19px rgba(0,0,0,0.1)",
            marginTop: { xs: 2, md: 0 }, // Stack vertically on mobile
          }}
        >
          <Typography
            variant="h4"
            sx={{
              marginBottom: 3,
              fontWeight: "bold",
              textAlign: "center",
              fontSize: { xs: "1.5rem", md: "2rem" },
            }}
          >
            User Login
          </Typography>
          {[1, 2, 3].map((num) => (
            <Button
              key={num}
              variant="contained"
              color="primary"
              onClick={loginFunctions[num - 1]}
              disabled={isDisabled}
              sx={{
                width: "100%",
                paddingY: 1.5,

                marginBottom: { xs: 2, xl: 3, sm: 2.5, md: 2.5, lg: 2.5 },
              }}
            >
              Log in - {num}
            </Button>
          ))}
        </Box>
      </Box>

      {/* Snackbar for server responses */}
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
    </div>
  );
};

export default LoginPage;
