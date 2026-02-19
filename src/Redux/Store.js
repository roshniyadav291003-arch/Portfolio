import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./ThemeSlice.js"// ✅ path must be correct

export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});
