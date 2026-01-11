import axios from "axios";

export const DeleteGithubDataApi = async ({username}) => {
  try {
    const response = await axios.post("/api/users/deleteAccount", { username });
    // Axios will throw for non-2xx responses, so we can directly return the data
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
