import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  Skeleton,
  useTheme,
  Alert,
  Snackbar,
} from "@mui/material";
import axios from "axios";
import userAvathar from "../../assets/staticFiles/userAvathar.jpeg";

interface User {
  id: number;
  username: string;
  role: string;
}

const apiUrl = import.meta.env.VITE_API_URL;

interface UserListFallbackProps {
  count: number;
}

const UserListFallback: React.FC<UserListFallbackProps> = ({ count }) => {
  return (
    <Grid container spacing={3}>
      {Array.from(new Array(count)).map((_, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card sx={{ boxShadow: 2, borderRadius: 2 }}>
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <Skeleton
                variant="circular"
                width={56}
                height={56}
                sx={{ mr: 2 }}
              />
              <Box sx={{ width: "100%" }}>
                <Skeleton variant="text" width="80%" />
                <Skeleton variant="text" width="60%" />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

const UserList: React.FC<{ users: User[] }> = ({ users }) => {
  const theme = useTheme();
  return (
    <Grid container spacing={3}>
      {users.map((user) => (
        <Grid item xs={12} sm={6} md={4} key={user.id}>
          <Card
            sx={{
              boxShadow: 3,
              borderRadius: 3,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 6,
              },
            }}
          >
            <CardContent sx={{ display: "flex", alignItems: "center" }}>
              <Avatar
                sx={{ width: 56, height: 56, mr: 2 }}
                src={userAvathar}
                alt="User Avatar"
              />
              <Box>
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{ color: theme.palette.primary.main }}
                >
                  {user.username}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Role: {user.role}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

const UserView: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );

  useEffect(() => {
    axios
      .get<User[]>(`${apiUrl}/api/users/getAll`, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        let errorMessage = "Error on loading items";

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
        setLoading(false);
      });
  }, []);

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const skeletonCount = users.length || 15;

  return (
    <Box sx={{ p: 3, maxWidth: "1200px", mx: "auto" }}>
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        sx={{ textAlign: "center", color: "#333", fontWeight: "bold" }}
      >
        User Directory
      </Typography>
      {loading ? (
        <UserListFallback count={skeletonCount} />
      ) : (
        <UserList users={users} />
      )}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{
          "& .MuiAlert-filledSuccess": {
            backgroundColor: "#2e7d32",
          },
          "& .MuiAlert-filledError": {
            backgroundColor: "#c62828",
          },
          "& .MuiAlert-message": {
            color: "#fff",
          },
          "& .MuiAlert-icon": {
            color: "#fff",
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
  );
};

export default UserView;
