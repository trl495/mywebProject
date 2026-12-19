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
  LinearProgress, // Import SelectChangeEvent
} from "@mui/material";
import MuiAlert, { AlertProps } from "@mui/material/Alert";

const apiUrl = import.meta.env.VITE_API_URL;

const RoleEdit: React.FC = () => {
  const axios = useAxios();
  const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
    function Alert(props, ref) {
      return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
    },
  );
  interface Permission {
    id: number;
    permissionName: string;
  }
  const [loading, setLoading] = useState(true);
  const [isDisabled, setIsDisabled] = useState(false);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [users, setUsers] = useState<
    {
      id: string;
      username: string;
      role: string;
    }[]
  >([]);
  const [selectedUser, setSelectedUser] = useState<string>("");
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [userName, setUserName] = useState<string>("");
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success",
  );
  useEffect(() => {
    axios
      .get<{ id: string; username: string; role: string }[]>(
        `${apiUrl}/api/users/getAll`,
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        },
      )
      .then((response: any) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error fetching users:", error);
        let errorMessage = "Error on delete Customer";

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
  }, []);

  // Handle user selection change
  const handleUserChange = async (event: SelectChangeEvent<string>) => {
    const selectedUserId = event.target.value as string;
    console.log("selectedUserId:", selectedUserId);

    // Update selected user state
    setSelectedUser(selectedUserId);

    // Find the selected user's role
    const selectedUserRole =
      users.find((user) => user.id === selectedUserId)?.role || "";
    setSelectedRole(selectedUserRole);
    setLoading(true);
    if (selectedUserId) {
      try {
        // Fetch user data based on selectedUserId
        const userResponse = await axios.get(
          `${apiUrl}/api/user/${selectedUserId}`,
          {
            withCredentials: true,
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        const userName = userResponse?.data?.username;
        console.log("username from response:", userName);

        // Update the userName state
        setUserName(userName); // Directly setting the username from the response

        // Fetch roles data based on the username (name)
        const rolesResponse = await axios.get(
          `${apiUrl}/api/roles/username/${userName}`,
          {
            withCredentials: true,
            headers: {
              "Content-Type": "application/json",
            },
          },
        );
        setLoading(false);

        setPermissions(rolesResponse.data.permissions);

        // Initialize checkedPermissions state based on fetched permissions

        // Update the checkedPermissions state
      } catch (error: any) {
        setLoading(false);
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
      }

      // Note: Accessing userName right after setUserName might not reflect the updated state immediately.
      console.log("Final userName (after async fetch):", name);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!userName) {
      setSnackbarMessage("Please select a username  before editing  role.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }

    console.log("final selected permissions", permissions);
    const permissionArray = permissions
      .filter((permission) => permission.permissionName)
      .map((permission) => permission.permissionName);
    console.log("permissionArray", permissionArray);
    const formData = {
      userName: userName,
      roleName: selectedRole.toUpperCase(),
      permissions: permissionArray,
    };
    setIsDisabled(true);
    setLoading(true);
    axios
      .patch(`${apiUrl}/api/roles/${userName}`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "application/json" },
      })
      .then((response) => {
        setIsDisabled(false);
        setLoading(false);
        console.log("Role updated successfully:", response);
        setSnackbarSeverity("success");
        setSnackbarMessage("Role updated successfully!");
        setSnackbarOpen(true);
      })
      .catch((error) => {
        setIsDisabled(false);
        setLoading(false);
        let errorMessage = "Error on edit role";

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
  const handleCloseSnackbar = (
    _event?: React.SyntheticEvent | Event,
    reason?: string,
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbarOpen(false);
  };

  const handleCreateUser = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "CREATE_USER",
      )
    ) {
      // If "CREATE_USER" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "CREATE_USER",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "CREATE_USER" permission does not exist, add it
      const newPermission: Permission = {
        id: 3, // Generates a unique id based on the current timestamp
        permissionName: "CREATE_USER",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleEditUser = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "EDIT_USER",
      )
    ) {
      // If "EDIT_USER" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "EDIT_USER",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "EDIT_USER" permission does not exist, add it
      const newPermission: Permission = {
        id: 2, // Generates a unique id based on the current timestamp
        permissionName: "EDIT_USER",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleViewUser = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "VIEW_USER",
      )
    ) {
      // If "VIEW_USER" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "VIEW_USER",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "VIEW_USER" permission does not exist, add it
      const newPermission: Permission = {
        id: 17, // Generates a unique id based on the current timestamp
        permissionName: "VIEW_USER",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handlePrivacy = () => {
    if (
      permissions.some((permission) => permission.permissionName === "PRIVACY")
    ) {
      // If "PRIVACY" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "PRIVACY",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "PRIVACY" permission does not exist, add it
      const newPermission: Permission = {
        id: 18, // Generates a unique id based on the current timestamp
        permissionName: "PRIVACY",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleCreateSale = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "CREATE_SALE",
      )
    ) {
      // If "CREATE_SALE" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "CREATE_SALE",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "CREATE_SALE" permission does not exist, add it
      const newPermission: Permission = {
        id: 1, // Generates a unique id based on the current timestamp
        permissionName: "CREATE_SALE",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleCreateRole = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "CREATE_ROLE",
      )
    ) {
      // If "CREATE_ROLE" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "CREATE_ROLE",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "CREATE_ROLE" permission does not exist, add it
      const newPermission: Permission = {
        id: 10, // Generates a unique id based on the current timestamp
        permissionName: "CREATE_ROLE",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleEditRole = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "EDIT_ROLE",
      )
    ) {
      // If "EDIT_ROLE" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "EDIT_ROLE",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "EDIT_ROLE" permission does not exist, add it
      const newPermission: Permission = {
        id: 9, // Generates a unique id based on the current timestamp
        permissionName: "EDIT_ROLE",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleDeleteRole = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "DELETE_ROLE",
      )
    ) {
      // If "DELETE_ROLE" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "DELETE_ROLE",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "DELETE_ROLE" permission does not exist, add it
      const newPermission: Permission = {
        id: 12, // Generates a unique id based on the current timestamp
        permissionName: "DELETE_ROLE",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleViewRole = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "VIEW_ROLE",
      )
    ) {
      // If "VIEW_ROLE" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "VIEW_ROLE",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "VIEW_ROLE" permission does not exist, add it
      const newPermission: Permission = {
        id: 5, // Generates a unique id based on the current timestamp
        permissionName: "VIEW_ROLE",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleViewSale = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "VIEW_SALE",
      )
    ) {
      // If "VIEW_SALE" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "VIEW_SALE",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "VIEW_SALE" permission does not exist, add it
      const newPermission: Permission = {
        id: 5, // Generates a unique id based on the current timestamp
        permissionName: "VIEW_SALE",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleDeleteSale = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "DELETE_SALE",
      )
    ) {
      // If "DELETE_SALE" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "DELETE_SALE",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "DELETE_SALE" permission does not exist, add it
      const newPermission: Permission = {
        id: 4, // Generates a unique id based on the current timestamp
        permissionName: "DELETE_SALE",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleCreateItem = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "CREATE_ITEM",
      )
    ) {
      // If "CREATE_ITEM" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "CREATE_ITEM",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "CREATE_ITEM" permission does not exist, add it
      const newPermission: Permission = {
        id: 11, // Generates a unique id based on the current timestamp
        permissionName: "CREATE_ITEM",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleViewItem = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "VIEW_ITEM",
      )
    ) {
      // If "VIEW_ITEM" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "VIEW_ITEM",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "VIEW_ITEM" permission does not exist, add it
      const newPermission: Permission = {
        id: 16, // Generates a unique id based on the current timestamp
        permissionName: "VIEW_ITEM",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleEditItem = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "EDIT_ITEM",
      )
    ) {
      // If "EDIT_ITEM" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "EDIT_ITEM",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "EDIT_ITEM" permission does not exist, add it
      const newPermission: Permission = {
        id: 13, // Generates a unique id based on the current timestamp
        permissionName: "EDIT_ITEM",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleDeleteItem = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "DELETE_ITEM",
      )
    ) {
      // If "DELETE_ITEM" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "DELETE_ITEM",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "DELETE_ITEM" permission does not exist, add it
      const newPermission: Permission = {
        id: 15, // Generates a unique id based on the current timestamp
        permissionName: "DELETE_ITEM",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleCreateCustomer = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "CREATE_CUSTOMER",
      )
    ) {
      // If "CREATE_CUSTOMER" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "CREATE_CUSTOMER",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "CREATE_CUSTOMER" permission does not exist, add it
      const newPermission: Permission = {
        id: 6, // Generates a unique id based on the current timestamp
        permissionName: "CREATE_CUSTOMER",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleViewCustomer = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "VIEW_CUSTOMER",
      )
    ) {
      // If "VIEW_CUSTOMER" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "VIEW_CUSTOMER",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "VIEW_CUSTOMER" permission does not exist, add it
      const newPermission: Permission = {
        id: 8, // Generates a unique id based on the current timestamp
        permissionName: "VIEW_CUSTOMER",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  const handleDeleteCustomer = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "DELETE_CUSTOMER",
      )
    ) {
      // If "DELETE_CUSTOMER" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "DELETE_CUSTOMER",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "DELETE_CUSTOMER" permission does not exist, add it
      const newPermission: Permission = {
        id: 7, // Generates a unique id based on the current timestamp
        permissionName: "DELETE_CUSTOMER",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };

  const handleEditCustomer = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "EDIT_CUSTOMER",
      )
    ) {
      // If "EDIT_CUSTOMER" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "EDIT_CUSTOMER",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "EDIT_CUSTOMER" permission does not exist, add it
      const newPermission: Permission = {
        id: 19, // Generates a unique id based on the current timestamp
        permissionName: "EDIT_CUSTOMER",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };

  const handleDeleteUser = () => {
    if (
      permissions.some(
        (permission) => permission.permissionName === "DELETE_USER",
      )
    ) {
      // If "DELETE_USER" permission exists, remove it
      const updatedPermissions = permissions.filter(
        (permission) => permission.permissionName !== "DELETE_USER",
      );
      setPermissions(updatedPermissions); // Update the permissions array
    } else {
      // If "DELETE_USER" permission does not exist, add it
      const newPermission: Permission = {
        id: 20, // Generates a unique id based on the current timestamp
        permissionName: "DELETE_USER",
      };
      setPermissions([...permissions, newPermission]); // Add the new permission
    }
  };
  // Handle Snackbar close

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
          padding: { xs: 2, md: 4 },
          backgroundColor: "#f9f9f9",
          minHeight: "100vh",
        }}
      >
        {/* Snackbar for success and error notifications */}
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
        {/* Title */}
        <Typography
          variant="h4"
          sx={{
            marginBottom: 3,
            fontWeight: "bold",
            textAlign: "center",
            color: "#333", // Dark professional color
          }}
        >
          Edit Roles Management
        </Typography>
        <form onSubmit={handleSubmit}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              padding: {
                xs: 2,
                sm: 2.5,
                md: 3,
                lg: 3.5,
                xl: 4,
              },
              width: { xs: "90vw", md: "60vw" },
              backgroundColor: "#fff",
              borderRadius: 4,
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)", // Subtle modern shadow
            }}
          >
            {/* User Selection */}
            <FormControl fullWidth sx={{ marginBottom: 3 }}>
              <InputLabel>User</InputLabel>
              <Select
                value={selectedUser}
                label="User"
                onChange={handleUserChange}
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
                  {/* {renderCheckboxes()} */}
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "CREATE_USER",
                        )}
                        onChange={handleCreateUser}
                      />
                    }
                    label="Create User"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "EDIT_USER",
                        )}
                        onChange={handleEditUser}
                      />
                    }
                    label="Edit User"
                  />

                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "VIEW_USER",
                        )}
                        onChange={handleViewUser}
                      />
                    }
                    label="View User"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "DELETE_USER",
                        )}
                        onChange={handleDeleteUser}
                      />
                    }
                    label="Delete User"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "PRIVACY",
                        )}
                        onChange={handlePrivacy}
                      />
                    }
                    label="privacy"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "CREATE_SALE",
                        )}
                        onChange={handleCreateSale}
                      />
                    }
                    label="Create Sale"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "CREATE_ROLE",
                        )}
                        onChange={handleCreateRole}
                      />
                    }
                    label="create Role"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "EDIT_ROLE",
                        )}
                        onChange={handleEditRole}
                      />
                    }
                    label="edit Role"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "DELETE_ROLE",
                        )}
                        onChange={handleDeleteRole}
                      />
                    }
                    label="Delete Role"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "VIEW_ROLE",
                        )}
                        onChange={handleViewRole}
                      />
                    }
                    label="View Role"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "VIEW_SALE",
                        )}
                        onChange={handleViewSale}
                      />
                    }
                    label="View Sale"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "DELETE_SALE",
                        )}
                        onChange={handleDeleteSale}
                      />
                    }
                    label="Delete Sale"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "CREATE_ITEM",
                        )}
                        onChange={handleCreateItem}
                      />
                    }
                    label="Create Item"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "VIEW_ITEM",
                        )}
                        onChange={handleViewItem}
                      />
                    }
                    label=" View  Item"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "EDIT_ITEM",
                        )}
                        onChange={handleEditItem}
                      />
                    }
                    label="Edit Item"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "DELETE_ITEM",
                        )}
                        onChange={handleDeleteItem}
                      />
                    }
                    label="Delete Item"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "CREATE_CUSTOMER",
                        )}
                        onChange={handleCreateCustomer}
                      />
                    }
                    label="Create Customer"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "VIEW_CUSTOMER",
                        )}
                        onChange={handleViewCustomer}
                      />
                    }
                    label="View Customer"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "EDIT_CUSTOMER",
                        )}
                        onChange={handleEditCustomer}
                      />
                    }
                    label="Edit Customer"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "DELETE_CUSTOMER",
                        )}
                        onChange={handleDeleteCustomer}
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
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "CREATE_SALE",
                        )}
                        onChange={handleCreateSale}
                      />
                    }
                    label="Create Sale"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "VIEW_SALE",
                        )}
                        onChange={handleViewSale}
                      />
                    }
                    label="View Sale"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "VIEW_ITEM",
                        )}
                        onChange={handleViewItem}
                      />
                    }
                    label=" View  Item"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "VIEW_USER",
                        )}
                        onChange={handleViewUser}
                      />
                    }
                    label="View User"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "VIEW_CUSTOMER",
                        )}
                        onChange={handleViewCustomer}
                      />
                    }
                    label="View Customer"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "VIEW_ROLE",
                        )}
                        onChange={handleViewRole}
                      />
                    }
                    label="View Role"
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={permissions.some(
                          (permission) =>
                            permission.permissionName === "PRIVACY",
                        )}
                        onChange={handlePrivacy}
                      />
                    }
                    label="privacy"
                  />
                </>
              )}
            </Box>
            {/* Submit Button */}
            <Button
              variant="contained"
              type="submit"
              disabled={isDisabled}
              sx={{
                marginTop: 3,
                backgroundColor: "#1976d2", // Professional blue
                color: "#fff",
                "&:hover": {
                  backgroundColor: "#115293", // Darker blue on hover
                },
              }}
            >
              Edit Role
            </Button>
          </Box>
        </form>
      </Box>
    </div>
  );
};
export default RoleEdit;
