import React, { useEffect, useState } from "react";
import { useAxios } from "../../hooks/useAxios";
import "./Roles.css";
import {
  Box,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  SelectChangeEvent,
  Snackbar,
  LinearProgress, // Import Snackbar
  // Import Alert for showing success or error messages
} from "@mui/material";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
const apiUrl = import.meta.env.VITE_API_URL;
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);
interface User {
  id: number;
  username: string;
  role: string;
}
const Roles: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<string>("");
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [userName, setUserName] = useState<string>("");
  // Snackbar state
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  const axios = useAxios();
  const [users, setUsers] = useState<
    {
      id: number;
      username: string;
      role: string;
    }[]
  >([]);
  // Permission States"
  const [createUser, setCreateUser] = useState<boolean>(false);
  const [editUser, setEditUser] = useState<boolean>(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [viewUser, setViewUser] = useState<boolean>(false);
  const [createRole, setCreateRole] = useState<boolean>(false);
  const [deleteRole, setDeleteRole] = useState<boolean>(false);
  const [createSale, setCreateSale] = useState<boolean>(false);
  const [editRole, setEditRole] = useState<boolean>(false);
  const [viewRole, setViewRole] = useState<boolean>(false);
  const [viewSale, setViewSale] = useState<boolean>(false);
  const [deleteSale, setDeleteSale] = useState<boolean>(false);
  const [createItem, setCreateItem] = useState<boolean>(false);
  const [viewItem, setViewItem] = useState<boolean>(false);
  const [editItem, setEditItem] = useState<boolean>(false);
  const [deleteItem, setDeleteItem] = useState<boolean>(false);
  const [createCustomer, setCreateCustomer] = useState<boolean>(false);
  const [viewCustomer, setViewCustomer] = useState<boolean>(false);
  const [deleteCustomer, setDeleteCustomer] = useState<boolean>(false);
  const [privacy, setPrivacy] = useState<boolean>(false);
  const [editCustomer, setEditCustomer] = useState<boolean>(false);
  // Fetch all users from server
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
        setLoading(false);
        let errorMessage = "Error on loading user";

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

        console.error("Error fetching users:", error);
        //  setLoading(false);
      });
  }, []);

  // Handle user selection change
  const handleUserChange = (event: SelectChangeEvent<string>) => {
    const selectedUserId = event.target.value as string;
    console.log("selectedUserId", selectedUserId);
    setSelectedUser(selectedUserId);
    setSelectedUser(selectedUserId);
    setSelectedUser(selectedUserId);
    const selectedUserRole =
      users.find((user) => String(user.id) === selectedUserId)?.role || "";
    setSelectedRole(selectedUserRole);

    const userId = selectedUserId;
    if (userId) {
      axios
        .get(`${apiUrl}/api/user/${userId}`, {
          withCredentials: true, // Include credentials like cookies in cross-origin requests
          headers: {
            "Content-Type": "application/json", // Set the Content-Type header
          },
        })
        .then((response) => {
          console.log("userName", response.data.username);
          setUserName(response.data.username);
          console.log("userName", response.data.username);
        })
        .catch((error) => {
          let errorMessage = "Error on loading specific user details";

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

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!userName) {
      setSnackbarMessage("Please select a username  before creating role.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    const permissions = new Set<string>();

    if (createUser) permissions.add("CREATE_USER");
    if (editUser) permissions.add("EDIT_USER");
    if (viewUser) permissions.add("VIEW_USER");
    if (createRole) permissions.add("CREATE_ROLE");
    if (editRole) permissions.add("EDIT_ROLE");
    if (viewRole) permissions.add("VIEW_ROLE");
    if (deleteRole) permissions.add("DELETE_ROLE");
    if (createSale) permissions.add("CREATE_SALE");
    if (viewSale) permissions.add("VIEW_SALE");
    if (deleteSale) permissions.add("DELETE_SALE");
    if (createItem) permissions.add("CREATE_ITEM");
    if (viewItem) permissions.add("VIEW_ITEM");
    if (editItem) permissions.add("EDIT_ITEM");
    if (deleteItem) permissions.add("DELETE_ITEM");
    if (createCustomer) permissions.add("CREATE_CUSTOMER");
    if (viewCustomer) permissions.add("VIEW_CUSTOMER");
    if (deleteCustomer) permissions.add("DELETE_CUSTOMER");
    if (privacy) permissions.add("PRIVACY");
    setIsDisabled(true);
    const formData = {
      userName: userName,
      roleName: selectedRole.toUpperCase(),
      permissions: Array.from(permissions),
    };

    axios
      .post(`${apiUrl}/api/roles`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      })
      .then((response) => {
        setIsDisabled(false);
        console.log("Role updated successfully:", response);
        setSnackbarSeverity("success");
        setSnackbarMessage("Role updated successfully!");
        setSnackbarOpen(true);
      })
      .catch((error) => {
        setIsDisabled(false);
        let errorMessage = "Error on creating role";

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
    setUserName("");
    setSelectedRole("");
  };
  // Handle Snackbar close
  const handleCloseSnackbar = (
    _event?: React.SyntheticEvent | Event,
    reason?: string,
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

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
          flexDirection: "column",
          alignItems: "center",
          padding: 4,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            marginBottom: 3,
            fontWeight: "bold",
            textAlign: "center",
            color: "#1976d2",
          }}
        >
          Roles Management
        </Typography>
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
        <form onSubmit={handleSubmit}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              padding: 4,
              width: { xs: "90vw", md: "60vw" },
              backgroundColor: "#ffffff",
              borderRadius: 3,
              boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
            }}
          >
            <FormControl fullWidth sx={{ marginBottom: 2 }}>
              <InputLabel>User</InputLabel>
              <Select
                value={selectedUser}
                label="User"
                onChange={handleUserChange} // Updated to use SelectChangeEvent
              >
                {users.map((user) => (
                  <MenuItem key={user.id} value={user.id}>
                    {user.username}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ marginBottom: 2 }}>
              <InputLabel>Role</InputLabel>
              <Select
                value={selectedRole}
                label="Role"
                onChange={(e) => setSelectedRole(e.target.value as string)}
                disabled // Set the selected role directly here
              >
                <MenuItem value="admin">Admin</MenuItem>
                <MenuItem value="user">User</MenuItem>
              </Select>
            </FormControl>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              {selectedRole === "admin" && (
                <>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={createUser}
                        onChange={(e) => setCreateUser(e.target.checked)}
                      />
                    }
                    label="Create User"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={editUser}
                        onChange={(e) => setEditUser(e.target.checked)}
                      />
                    }
                    label="Edit User"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={viewUser}
                        onChange={(e) => setViewUser(e.target.checked)}
                      />
                    }
                    label="View User"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={privacy}
                        onChange={(e) => setPrivacy(e.target.checked)}
                      />
                    }
                    label="privacy"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={createSale}
                        onChange={(e) => setCreateSale(e.target.checked)}
                      />
                    }
                    label="Create Sale"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={createRole}
                        onChange={(e) => setCreateRole(e.target.checked)}
                      />
                    }
                    label="create Role"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={editRole}
                        onChange={(e) => setEditRole(e.target.checked)}
                      />
                    }
                    label="edit Role"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={deleteRole}
                        onChange={(e) => setDeleteRole(e.target.checked)}
                      />
                    }
                    label="Delete Role"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={viewRole}
                        onChange={(e) => setViewRole(e.target.checked)}
                      />
                    }
                    label="View Role"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={viewSale}
                        onChange={(e) => setViewSale(e.target.checked)}
                      />
                    }
                    label="View Sale"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={deleteSale}
                        onChange={(e) => setDeleteSale(e.target.checked)}
                      />
                    }
                    label="Delete Sale"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={createItem}
                        onChange={(e) => setCreateItem(e.target.checked)}
                      />
                    }
                    label="Create Item"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={viewItem}
                        onChange={(e) => setViewItem(e.target.checked)}
                      />
                    }
                    label=" View  Item"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={editItem}
                        onChange={(e) => setEditItem(e.target.checked)}
                      />
                    }
                    label="Edit Item"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={deleteItem}
                        onChange={(e) => setDeleteItem(e.target.checked)}
                      />
                    }
                    label="Delete Item"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={createCustomer}
                        onChange={(e) => setCreateCustomer(e.target.checked)}
                      />
                    }
                    label="Create Customer"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={viewCustomer}
                        onChange={(e) => setViewCustomer(e.target.checked)}
                      />
                    }
                    label="View Customer"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={editCustomer}
                        onChange={(e) => setEditCustomer(e.target.checked)}
                      />
                    }
                    label="Edit Customer"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={deleteCustomer}
                        onChange={(e) => setDeleteCustomer(e.target.checked)}
                      />
                    }
                    label="Delete Customer"
                  />
                </>
              )}
              {selectedRole === "user" && (
                <>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={createSale}
                        onChange={(e) => setCreateSale(e.target.checked)}
                      />
                    }
                    label="Create Sale"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={viewUser}
                        onChange={(e) => setViewUser(e.target.checked)}
                      />
                    }
                    label="View User"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={viewSale}
                        onChange={(e) => setViewSale(e.target.checked)}
                      />
                    }
                    label="View Sale"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={viewItem}
                        onChange={(e) => setViewItem(e.target.checked)}
                      />
                    }
                    label=" View  Item"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={viewCustomer}
                        onChange={(e) => setViewCustomer(e.target.checked)}
                      />
                    }
                    label="View Customer"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={viewRole}
                        onChange={(e) => setViewRole(e.target.checked)}
                      />
                    }
                    label="View Role"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={privacy}
                        onChange={(e) => setPrivacy(e.target.checked)}
                      />
                    }
                    label="privacy"
                  />
                </>
              )}
            </Box>
            <Button
              variant="contained"
              color="primary"
              type="submit"
              disabled={isDisabled} // Disable button based on the state
              sx={{ marginTop: 3 }}
            >
              Assign Role
            </Button>
          </Box>
        </form>
      </Box>
    </div>
  );
};

export default Roles;
