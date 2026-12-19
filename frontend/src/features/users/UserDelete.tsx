import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Avatar,
  Skeleton,
  Button,
  Snackbar,
  LinearProgress,
} from "@mui/material";
import userAvathar from "../../assets/staticFiles/userAvathar.jpeg";
import { useAxios } from "../../hooks/useAxios";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
interface User {
  id: number;
  username: string;
  role: string;
}

const apiUrl = import.meta.env.VITE_API_URL;

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);

const UserListFallback: React.FC<{ count: number }> = ({ count }) => {
  return (
    <Grid container spacing={3}>
      {Array.from(new Array(count)).map((_, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card sx={{ borderRadius: "12px", boxShadow: 3 }}>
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

const UserList: React.FC<{
  users: User[];
  disabled: boolean;
  onDelete: (id: number) => void;
}> = ({ users, disabled, onDelete }) => {
  return (
    <Grid container spacing={3}>
      {users.map((user) => (
        <Grid item xs={12} sm={6} md={4} key={user.id}>
          <Card
            sx={{
              borderRadius: "12px",
              boxShadow: 3, // Add shadow for depth
              transition: "0.3s", // Smooth transition for hover effect
              "&:hover": {
                boxShadow: 6, // Increase shadow on hover
              },
            }}
          >
            <CardContent
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Avatar
                  sx={{ width: 56, height: 56, mr: 2 }}
                  src={userAvathar}
                  alt="User Avatar"
                />
                <Box>
                  <Typography variant="h6" component="h2">
                    {user.username}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Role: {user.role}
                  </Typography>
                </Box>
              </Box>
              <Button
                variant="contained"
                disabled={disabled} // Disable the button if disabled is true
                sx={{
                  backgroundColor: "red",
                  color: "white",
                  borderRadius: "8px", // Rounded corners for button
                  "&:hover": {
                    backgroundColor: "#c62828", // Darker red on hover
                  },
                }}
                onClick={() => onDelete(user.id)}
              >
                Delete
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

const UserDelete: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadings, setLoadings] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );

  const [isDisabled, setIsDisabled] = useState(false);

  const axios = useAxios();
  const fetchUsers = () => {
    setLoading(true);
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
        let errorMessage = "Error on loading users";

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
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = (id: number) => {
    setIsDisabled(true);
    setLoadings(true);
    axios
      .delete(`${apiUrl}/api/users/delete/${id}`, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        setLoadings(false);
        setIsDisabled(false);
        setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));

        setSnackbarMessage(
          response.data.message || "User deleted successfully.",
        );
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
      })
      .catch((error) => {
        setLoadings(false);
        setIsDisabled(false);
        console.error("Error deleting user:", error);
        let errorMessage = "Error on deleting user";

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
      });
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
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
      <Box
        sx={{
          p: 3,
          position: "relative",
          minHeight: "100vh",
          backgroundColor: "#f5f5f5",
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          sx={{ fontWeight: 600, marginBottom: 2 }}
        >
          User List
        </Typography>

        {loading ? (
          <UserListFallback count={15} />
        ) : (
          <UserList
            users={users}
            disabled={isDisabled}
            onDelete={handleDelete}
          />
        )}
      </Box>
    </>
  );
};

export default UserDelete;
