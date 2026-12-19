import { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import LoginPage from "./features/auth/LoginPage";
import { AuthProvider, UseAuth } from "./features/auth/AuthProvider";
import ErrorBoundary from "./components/ErrorHandling/ErrorBoundary";
import loadingImage from "../src/assets/staticFiles/loadingImage.png";

const LazyLoadedComponents = lazy(
  () => import("./routes/LazyLoadedComponents"),
);

const loadingContainerStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  backgroundColor: "#f0f0f0",
};

const imageStyle: React.CSSProperties = {
  width: "50%",
  maxWidth: "300px",
  height: "auto",
  marginBottom: "20px",
};

const textStyle: React.CSSProperties = {
  fontSize: "18px",
  color: "#333",
  fontWeight: "500",
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
};

const AppRoutes: React.FC = () => {
  const { isAuthenticated } = UseAuth();

  return (
    <Suspense fallback={<InitialLoadingScreen />}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        {isAuthenticated ? (
          <>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/*" element={<LazyLoadedComponents />} />
          </>
        ) : (
          <Route path="*" element={<Navigate to="/login" />} />
        )}
      </Routes>
    </Suspense>
  );
};

export default App;
const InitialLoadingScreen: React.FC = () => (
  <div style={loadingContainerStyle}>
    <img src={loadingImage} alt="Loading..." style={imageStyle} />
    <div style={textStyle}>Loading...</div>
  </div>
);
