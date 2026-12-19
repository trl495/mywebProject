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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
} from "@mui/material";
import EditNoteSharpIcon from "@mui/icons-material/EditNoteSharp";

import MuiAlert, { AlertProps } from "@mui/material/Alert";
// import EditIcon from "@mui/icons-material/Edit";
import { IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useAxios } from "../../hooks/useAxios";
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);

interface User {
  id: number;
  username: string;
  password: string;
  role: string;
}

const apiUrl = import.meta.env.VITE_API_URL;

interface UserListFallbackProps {
  count: number;
}

const userAvathar = "/staticFiles/userAvathar.jpeg";
const UserListFallback: React.FC<UserListFallbackProps> = ({ count }) => (
  <Grid container spacing={3}>
    {Array.from(new Array(count)).map((_, index) => (
      <Grid item xs={12} sm={6} md={4} key={index}>
        <Card>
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

const UserList: React.FC<{ users: User[]; onEdit: (user: User) => void }> = ({
  users,
  onEdit,
}) => (
  <Grid container spacing={3}>
    {users.map((user) => (
      <Grid item xs={12} sm={6} md={4} key={user.id}>
        <Card elevation={3} sx={{ borderRadius: "16px" }}>
          {" "}
          {/* Custom border radius applied here */}
          <CardContent
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Avatar
                sx={{ width: 56, height: 56, mr: 2 }}
                src={userAvathar}
                alt="User Avatar"
              />
              <Box>
                <Typography
                  variant="h6"
                  component="div"
                  sx={{ fontWeight: 600, color: "blue" }}
                >
                  {user.username}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Role: {user.role}
                </Typography>
              </Box>
            </Box>
            <Button
              variant="outlined"
              onClick={() => onEdit(user)}
              color="primary"
              startIcon={
                <EditNoteSharpIcon sx={{ color: "blue" }} /> // Blue icon applied here
              }
            />
          </CardContent>
        </Card>
      </Grid>
    ))}
  </Grid>
);

const UserEdit: React.FC = () => {
  const axios = useAxios();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadings, setLoadings] = useState(false);
  const [open, setOpen] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const [password, setPassword] = useState(""); // Correctly initialize password state
  const [showPassword, setShowPassword] = useState(false); // State to toggle password visibility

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
        let errorMessage = "Error on load user";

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

  const handleEditOpen = (user: User) => {
    setCurrentUser(user);
    setOpen(true);
  };

  const handleEditClose = () => {
    setOpen(false);
  };

  const handleSave = () => {
    if (currentUser) {
      const userId = currentUser.id;
      if (password !== "") {
        currentUser.password = password;
      }
      console.log("modified password", currentUser.password);
      const updatedUser = {
        id: userId,
        username: currentUser.username,
        password: currentUser.password,
        role: currentUser.role,
      };
      setPassword("");
      setIsDisabled(true);
      setLoadings(true);
      axios
        .put(`${apiUrl}/api/users/edit/${userId}`, updatedUser, {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          setLoadings(false);
          setIsDisabled(false);
          setUsers((prevUsers) =>
            prevUsers.map((user) =>
              user.id === userId ? response.data : user,
            ),
          );
          setSnackbarMessage("User updated successfully!");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);
          handleEditClose();
        })
        .catch((error) => {
          setLoadings(false);
          setIsDisabled(false);
          let errorMessage = "Error on user Edit";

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
    }
  };
  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const skeletonCount = users.length || 15;

  return (
    <div>
      {loadings && (
        <LinearProgress
          sx={{
            height: 4,
            "& .MuiLinearProgress-bar": { backgroundColor: "red" },
          }}
        />
      )}
      <Box sx={{ p: 3, backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
        <Typography
          variant="h5"
          component="h2"
          sx={{ mb: 3, fontWeight: 700, textAlign: "center" }}
        >
          Edit User List
        </Typography>
        {loading ? (
          <UserListFallback count={skeletonCount} />
        ) : (
          <UserList users={users} onEdit={handleEditOpen} />
        )}

        {/* Edit User Modal */}
        <Dialog
          open={open}
          onClose={handleEditClose}
          fullWidth
          maxWidth="sm"
          sx={{ borderRadius: 2 }}
        >
          <DialogTitle
            sx={{
              fontWeight: 600,
              fontSize: "1.5rem",
              textAlign: "center",
              borderBottom: "1px solid #e0e0e0", // Optional: Add a bottom border for separation
              borderRadius: "8px 8px 0 0", // Rounded top corners
            }}
          >
            Edit User
          </DialogTitle>
          <DialogContent
            sx={{
              padding: 3,
              borderRadius: "0 0 8px 8px", // Rounded bottom corners
              bgcolor: "#f9f9f9", // Light background color
            }}
          >
            {currentUser && (
              <Box>
                <TextField
                  autoFocus
                  margin="normal"
                  label="Username"
                  type="text"
                  fullWidth
                  variant="outlined"
                  value={currentUser.username}
                  onChange={(e) =>
                    setCurrentUser({ ...currentUser, username: e.target.value })
                  }
                  sx={{
                    marginBottom: 2,
                    borderRadius: "8px", // Make input fields modern with rounded corners
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderRadius: "8px", // Rounded border for outlined input
                      },
                    },
                  }}
                />
                <TextField
                  autoFocus
                  margin="normal"
                  label="Password" // Capitalized for consistency
                  type={showPassword ? "text" : "password"} // Toggle between text and password
                  fullWidth
                  variant="outlined"
                  value={password} // Use the correct state variable
                  onChange={(e) => setPassword(e.target.value)} // Update password state correctly
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={handleTogglePasswordVisibility}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    marginBottom: 2,
                    borderRadius: "8px", // Make input fields modern with rounded corners
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderRadius: "8px", // Rounded border for outlined input
                      },
                    },
                  }}
                />
                <FormControl fullWidth sx={{ marginBottom: 2 }}>
                  <InputLabel id="role-label">Role</InputLabel>
                  <Select
                    labelId="role-label"
                    id="role-select"
                    value={currentUser.role}
                    label="Role"
                    onChange={(e) =>
                      setCurrentUser({ ...currentUser, role: e.target.value })
                    }
                    sx={{
                      borderRadius: "8px", // Rounded border for select field
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px", // Rounded border for outlined select
                      },
                    }}
                  >
                    <MenuItem value="admin">admin</MenuItem>
                    <MenuItem value="user">user</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            )}
          </DialogContent>
          <DialogActions
            sx={{
              display: "flex",
              justifyContent: "space-between",
              borderTop: "1px solid #e0e0e0", // Optional: Add a top border for separation
            }}
          >
            <Button
              onClick={handleEditClose}
              variant="outlined"
              fullWidth
              sx={{
                borderRadius: "8px", // Rounded corners for button
                marginRight: 1,
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              variant="contained"
              color="primary"
              fullWidth
              disabled={isDisabled}
              sx={{
                borderRadius: "8px", // Rounded corners for button
              }}
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar for notifications */}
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
    </div>
  );
};

export default UserEdit;
