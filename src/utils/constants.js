// Application constants
export const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3001/api";

export const ROUTES = {
  HOME: "/",
  CLIENT: "/client",
  ADMIN: "/admin",
  LOGIN: "/login",
  REGISTER: "/register",
};

export const TOAST_MESSAGES = {
  SUCCESS: {
    LOGIN: "Successfully logged in!",
    LOGOUT: "Successfully logged out!",
    SAVE: "Changes saved successfully!",
    DELETE: "Item deleted successfully!",
  },
  ERROR: {
    LOGIN: "Login failed. Please check your credentials.",
    NETWORK: "Network error. Please try again.",
    VALIDATION: "Please check your input and try again.",
  },
};
