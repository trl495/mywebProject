import React from "react";
import {
  Box,
  Collapse,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Card,
  CardContent,
  Skeleton,
} from "@mui/material";
import Header from "../components/Header/Header";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import SecurityIcon from "@mui/icons-material/Security";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import InventoryIcon from "@mui/icons-material/Inventory";
import SettingsIcon from "@mui/icons-material/Settings";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
const drawerWidth = 240;

interface MenuItem {
  text: string;
  actions: string[];
  icon: React.ReactNode; // Define icon as a React node
}

const Layout: React.FunctionComponent<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [desktopOpen, setDesktopOpen] = React.useState(false);
  const [open, setOpen] = React.useState<{ [key: string]: boolean }>({});
  const navigate = useNavigate();

  const handleClick = (item: MenuItem, action?: string) => {
    if (action || item?.actions?.length === 0) {
      setMobileOpen(false);
      setDesktopOpen(false);

      // Collapse the submenu after navigation
      setOpen((prevOpen) => ({
        ...prevOpen,
        [item.text]: false, // Close the submenu after navigation
      }));

      // Navigation logic
      switch (action) {
        case "createUser":
          navigate("/create-user");
          break;
        case "createItem":
          navigate("/itemCreation");
          break;
        case "updateItem":
          navigate("/itemUpdated");
          break;
        case "itemView":
          navigate("/ViewItem");
          break;
        case "deleteItem":
          navigate("/itemDelete");
          break;
        case "viewUser":
          navigate("/userView");
          break;
        case "deleteUser":
          navigate("/userDelete");
          break;
        case "editUser":
          navigate("/userEdit");
          break;
        case "createRole":
          navigate("/roles");
          break;
        case "editeRole":
          navigate("/editeRole");
          break;
        case "viewRole":
          navigate("/viewRole");
          break;
        case "CreateCustomer":
          navigate("/createCustomer");
          break;
        case "CustomerList":
          navigate("/ViewCustomer");
          break;
        case "updatedCustomer":
          navigate("/updatedCustomer");
          break;
        case "DeleteCustomer":
          navigate("/deleteCustomer");
          break;
        case "createSale":
          navigate("/createSale");
          break;
        case "saleList":
          navigate("/saleList");
          break;
        default:
          if (item.text === "Dashboard") {
            navigate("/dashboard");
          }
          if (item.text === "myproject") {
            navigate("/myProject");
          }
      }
    } else {
      // Toggle the submenu open/close state
      setOpen((prevOpen) => ({
        ...prevOpen,
        [item.text]: !prevOpen[item.text],
      }));
    }
  };

  const menuItems: MenuItem[] = [
    { text: "Dashboard", actions: [], icon: <HomeIcon /> },
    {
      text: "Users",
      actions: ["viewUser", "createUser", "editUser", "deleteUser"],
      icon: <PeopleIcon />,
    },
    {
      text: "Roles",
      actions: ["viewRole", "createRole", "editeRole"],
      icon: <SecurityIcon />,
    },
    {
      text: "Sales",
      actions: ["createSale", "saleList"],
      icon: <AttachMoneyIcon />,
    },
    {
      text: "Items",
      actions: ["itemView", "createItem", "updateItem", "deleteItem"],
      icon: <InventoryIcon />,
    },
    {
      text: "Customer",
      actions: [
        "CustomerList",
        "CreateCustomer",
        "updatedCustomer",
        "DeleteCustomer",
      ],
      icon: <SupportAgentIcon />,
    },
    { text: "myproject", actions: [], icon: <SettingsIcon /> },
  ];

  const handleDrawerToggle = () => {
    if (window.innerWidth < 600) {
      setMobileOpen(!mobileOpen);
    } else {
      setDesktopOpen(!desktopOpen);
    }
  };

  const drawer = (
    <Box
      sx={{
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          boxSizing: "border-box",
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255, 255, 255, 0.5)",
          borderRight: "1px solid rgba(255,255,255,0.2)",
        },
      }}
    >
      <List>
        {menuItems.map((item) => (
          <React.Fragment key={item.text}>
            <ListItem component="li">
              <ListItemButton
                onClick={() => handleClick(item)}
                sx={{ borderRadius: "8px" }}
              >
                {item.icon}&nbsp;
                <ListItemText primary={item.text} />
                {item.actions.length > 0 &&
                  (open[item.text] ? <ExpandLess /> : <ExpandMore />)}
              </ListItemButton>
            </ListItem>
            {item.actions.length > 0 && (
              <Collapse in={open[item.text]} timeout="auto" unmountOnExit>
                <List
                  component="div"
                  disablePadding
                  sx={{
                    backgroundColor: "rgba(255, 255, 255, 0.5)",
                    borderLeft: "4px solid #d3d3d3",
                    borderRadius: "8px",
                  }}
                >
                  {item.actions.map((action) => (
                    <ListItemButton
                      key={action}
                      sx={{
                        pl: 4,
                        borderRadius: "8px",
                        "&:hover": {
                          backgroundColor: "rgba(200,200,200,0.3)",
                        },
                      }}
                      onClick={() => handleClick(item, action)}
                    >
                      <ListItemText primary={action} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            )}
          </React.Fragment>
        ))}
      </List>
    </Box>
  );

  // Skeleton fallback content for loading state
  const skeletonFallback = (
    <Box sx={{ display: "flex", flexDirection: "column", padding: "16px" }}>
      {[...Array(5)].map((_, index) => (
        <Card key={index} sx={{ marginBottom: "16px" }}>
          <CardContent>
            <Skeleton variant="text" width="80%" height={30} />
            <Skeleton variant="text" width="60%" height={20} />
            <Skeleton variant="rectangular" width="100%" height={150} />
            <Skeleton variant="text" width="40%" height={20} />
          </CardContent>
        </Card>
      ))}
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <Box
        component="nav"
        sx={{ flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              backdropFilter: "blur(10px)",
              backgroundColor: "rgba(255, 255, 255, 0.5)",
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Desktop Drawer */}
        <Drawer
          variant="temporary"
          open={desktopOpen}
          onClose={handleDrawerToggle}
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              backdropFilter: "blur(10px)",
              backgroundColor: "rgba(255, 255, 255, 0.5)",
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width:
            mobileOpen || desktopOpen
              ? `calc(100% - ${drawerWidth}px)`
              : "100%",
          transition: "width 0.3s ease",
          marginTop: "-70px",
        }}
      >
        <Toolbar />
        <Header onDrawerToggle={handleDrawerToggle} />

        {/* Replace children with skeletonFallback for loading state */}
        {children ? children : skeletonFallback}
      </Box>
    </Box>
  );
};

export default Layout;
