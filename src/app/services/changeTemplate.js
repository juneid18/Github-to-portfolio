import axios from "axios";

export const ChangeTemplate = async ({email, selectedTemplate}) => {
  try {
    const response = await axios.post("/api/users/changeTemplate", { email, selectedTemplate });
    // Axios will throw for non-2xx responses, so we can directly return the data
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
