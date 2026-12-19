import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Snackbar,
  Alert,
  Skeleton,
  Grid,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAxios } from "../../hooks/useAxios";

interface SaledItem {
  id: string;
  itemName: string;
  category: string;
  price: number;
  stock: number;
  quantity: number;
  saledItemAmount: number;
  totalPrice: number;
}

interface Sale {
  id: string;
  customerName: string;
  totalQuantity: number;
  totalAmount: number;
  saledItems: SaledItem[];
}

const TotalSales: React.FC = () => {
  const [sales, setSales] = useState<Sale[] | null>(null);
  const [totalSalesAmount, setTotalSalesAmount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [openSnackbar, setOpenSnackbar] = useState<boolean>(false);

  const navigate = useNavigate();
  const axiosInstance = useAxios(navigate);
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const response = await axiosInstance.get(`${apiUrl}/api/sales`, {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        });

        const salesData: Sale[] = response.data;
        setSales(salesData);

        // Calculate the total sales amount
        const totalAmount = salesData.reduce(
          (acc, sale) => acc + sale.totalAmount,
          0,
        );
        setTotalSalesAmount(totalAmount);
      } catch (err) {
        setError("Failed to fetch sales data");
        setOpenSnackbar(true);
      } finally {
        setLoading(false);
      }
    };

    fetchSales();
  }, [axiosInstance, apiUrl]);

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };

  return (
    <Box sx={{ padding: 2, maxWidth: "1200px", margin: "0 auto" }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Total Sales
      </Typography>

      {loading ? (
        <Grid container spacing={2} direction="column">
          {Array.from(Array(3)).map((_, index) => (
            <Grid item xs={12} key={index}>
              <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
                <CardContent>
                  {/* Simulating Customer Name */}
                  <Skeleton
                    variant="text"
                    sx={{ fontSize: "1.5rem", marginBottom: 1 }}
                  />
                  {/* Simulating Total Amount */}
                  <Skeleton
                    variant="text"
                    sx={{ fontSize: "1rem", marginBottom: 1 }}
                  />
                  {/* Simulating Items List */}
                  <Skeleton
                    variant="text"
                    sx={{ fontSize: "0.875rem", marginBottom: 0.5 }}
                  />
                  <Skeleton
                    variant="text"
                    sx={{ fontSize: "0.875rem", marginBottom: 0.5 }}
                  />
                  <Skeleton
                    variant="text"
                    sx={{ fontSize: "0.875rem", marginBottom: 0.5 }}
                  />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : error ? (
        <Snackbar
          open={openSnackbar}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
        >
          <Alert
            onClose={handleCloseSnackbar}
            severity="error"
            sx={{ width: "100%" }}
          >
            {error}
          </Alert>
        </Snackbar>
      ) : (
        <>
          {sales?.map((sale) => (
            <Card
              key={sale.id}
              sx={{ marginBottom: 2, borderRadius: 2, boxShadow: 3 }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  component="h2"
                  sx={{ fontWeight: "bold" }}
                >
                  Customer: {sale.customerName}
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: 1 }}>
                  Total Amount: ₹{sale.totalAmount.toLocaleString()}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: "bold", marginBottom: 1 }}
                >
                  Items:
                </Typography>
                <ul>
                  {sale.saledItems.map((item) => (
                    <li key={item.id}>
                      {item.itemName} - ₹{item.saledItemAmount.toLocaleString()}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}

          <Card
            sx={{
              backgroundColor: "#f0f4c3",
              marginTop: 3,
              borderRadius: 2,
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                component="h3"
                sx={{ fontWeight: "bold" }}
              >
                Total Sales Amount: ₹{totalSalesAmount.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </>
      )}
    </Box>
  );
};

export default TotalSales;
