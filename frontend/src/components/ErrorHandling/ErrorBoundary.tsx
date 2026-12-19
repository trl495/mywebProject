import React, { useState, useEffect } from "react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

const ErrorBoundary: React.FC<ErrorBoundaryProps> = ({ children }) => {
  const [hasError, setHasError] = useState(false);

  // Simulate catching errors using useEffect
  useEffect(() => {
    // Custom error handler
    const handleError = (error: Error) => {
      console.error("Caught error:", error);
      setHasError(true);
    };

    // Add global error listener (optional)
    window.addEventListener("error", (e) => handleError(e.error));

    return () => {
      window.removeEventListener("error", (e) => handleError(e.error));
    };
  }, []);

  if (hasError) {
    return <h1>Something went wrong.</h1>;
  }

  return <>{children}</>;
};

export default ErrorBoundary;
