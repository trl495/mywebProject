// LoadingSpinner.tsx
import React from "react";
import { Oval } from "react-loader-spinner";
import "./LoadingSpinner.css";

const LoadingSpinner: React.FC = () => (
  <div className="spinner">
    <Oval color="#36d7b7" height={80} width={80} />
  </div>
);

export default LoadingSpinner;
