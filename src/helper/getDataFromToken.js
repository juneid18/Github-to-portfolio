import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

export const getDataFromToken = () => {
  try {
    const token = Cookies.get("token");
    return token ? jwtDecode(token) : null; // Direct usage
  } catch (error) {
    console.error("Error decoding token:", error.message);
    return null;
  }
};