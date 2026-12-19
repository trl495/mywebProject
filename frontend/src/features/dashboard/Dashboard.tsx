import React from "react";
import { Box, Typography, Paper, Grid, Avatar, Button } from "@mui/material";
import mobileImg from "./staticfiles/mobileImg.jpeg";
import bluetoothImg from "./staticfiles/bluetoothImg.jpeg";
import latopImg from "./staticfiles/latopImg.jpeg";
import pendriveImg from "./staticfiles/pendriveImg.jpeg";
import SysGudgetImg from "./staticfiles/SysGudgetImg.jpeg";
import modemImg from "./staticfiles/modemImg.jpeg";
import printer from "./staticfiles/printer.jpeg";
import tabImg from "./staticfiles/tabImg.jpeg";
import { useNavigate } from "react-router-dom";

const cardData = [
  { name: "Mobile", img: mobileImg },

  { name: "Pendrive", img: pendriveImg },

  { name: "Laptop", img: latopImg },

  { name: "Earphone", img: bluetoothImg },

  { name: "Tab", img: tabImg },

  { name: "Printer", img: printer },

  { name: "SysGadget", img: SysGudgetImg },

  { name: "Modem", img: modemImg },
];

const additionalCards = [
  { name: "Total Sales", img: "path/to/new_card_1.jpg" },

  { name: "Customer Report", img: "path/to/new_card_2.jpg" },
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  // Handle button click for cards
  // Handle button click for cards

  const handleCardClick = (cardName: string) => {
    if (cardName === "Mobile") {
      navigate("/mobileReport");
    } else if (cardName === "Pendrive") {
      navigate("/pendriveReport");
    } else if (cardName === "Laptop") {
      navigate("/laptopReport");
    } else if (cardName === "Earphone") {
      navigate("/earphoneReport");
    } else if (cardName === "Tab") {
      navigate("/tabReport");
    } else if (cardName === "Printer") {
      navigate("/printerReport");
    } else if (cardName === "SysGadget") {
      navigate("/sysgadgetReport");
    } else if (cardName === "Modem") {
      navigate("/modemReport");
    }
    // Add any additional actions here if needed
  };
  const handleAddCardClick = (cardName: string) => {
    if (cardName === "Total Sales") {
      navigate("/totalSale");
    }
    if (cardName === "Customer Report") {
      navigate("/totalSale");
    }
  };
  return (
    <Box sx={{ bgcolor: "#f7f7f7" }}>
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#333", marginBottom: "2rem" }}
      >
        Status of Items & Sales
      </Typography>
      {/* Main Grid for existing cards */}
      <Grid container spacing={3}>
        {cardData.map((card, index) => (
          <Grid item xs={6} sm={4} md={3} key={index}>
            <Paper
              elevation={4}
              sx={{
                padding: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "180px",
                backgroundColor: "#fff",
                borderRadius: "16px",
                transition: "0.3s ease-in-out",
                "&:hover": {
                  boxShadow: "0px 12px 24px rgba(0, 0, 0, 0.2)",
                  transform: "translateY(-8px)",
                },
              }}
            >
              <Avatar
                alt={card.name}
                src={card.img}
                sx={{ width: 64, height: 64, mb: 2 }}
              />
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: "#333" }}
              >
                {card.name}
              </Typography>
              <Typography
                variant="body2"
                color="textSecondary"
                sx={{ marginTop: "0.5rem" }}
              >
                Sale Report
              </Typography>
              <Button
                variant="contained"
                sx={{
                  marginTop: 2,
                  width: "100%",
                  backgroundColor: "#1976d2",
                  color: "#fff",
                  borderRadius: "8px",
                  "&:hover": { backgroundColor: "#115293" },
                }}
                onClick={() => handleCardClick(card.name)} // Call the handler
              >
                View
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
      {/* Additional Grid for new cards */}
      <Grid container spacing={3} sx={{ marginTop: 4 }}>
        {additionalCards.map((card, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Paper
              elevation={4}
              sx={{
                padding: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "180px",
                backgroundColor: "#fff",
                borderRadius: "16px",
                transition: "0.3s ease-in-out",
                "&:hover": {
                  boxShadow: "0px 12px 24px rgba(0, 0, 0, 0.2)",
                  transform: "translateY(-8px)",
                },
              }}
            >
              <Avatar
                alt={card.name}
                src={card.img}
                sx={{ width: 64, height: 64, mb: 2 }}
              />
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", color: "#333" }}
              >
                {card.name}
              </Typography>
              <Typography
                variant="body2"
                color="textSecondary"
                sx={{ marginTop: "0.5rem" }}
              >
                Sale Report
              </Typography>
              <Button
                variant="contained"
                sx={{
                  marginTop: 2,
                  width: "100%",
                  backgroundColor: "#1976d2",
                  color: "#fff",
                  borderRadius: "8px",
                  "&:hover": { backgroundColor: "#115293" },
                }}
                onClick={() => handleAddCardClick(card.name)} // Call the handler
              >
                View
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;
