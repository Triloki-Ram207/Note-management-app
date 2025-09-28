import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./slices"; // Import the user slice reducer

export const store = configureStore({
  reducer: {
    notes: userReducer, // Import the user slice reducer
  },
});
