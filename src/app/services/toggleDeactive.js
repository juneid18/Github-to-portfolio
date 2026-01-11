import axios from "axios";

export const ToggleDeactive = async ({username}) => {
  try {
    const response = await axios.post("/api/users/toggleDeactive", { username });
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
