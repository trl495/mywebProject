// src/app/store.ts

import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/userSlice"; // Import your slice

// Configure your store
const store = configureStore({
  reducer: {
    user: userReducer, // Register the user slice in the store
  },
});

// Define RootState as the return type of the store's getState function
export type RootState = ReturnType<typeof store.getState>;

// Export the store itself
export default store;
