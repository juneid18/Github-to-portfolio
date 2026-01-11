import axios from "axios";

const HandleGithubData = async ({ email, username, template }) => {
  try {
    if(!username && !template){
        return "All fields are must required!"
    }
    const res = await axios.post("/api/users/gitdata", {
      username,
      template,
    });
    if (!res || !res.data) {
      return "sorry there is no response !";
    }
    return "Github Data is fetched Successfully";
  } catch (error) {
    console.log("Error occurred while fetching git data:", error);
    return "An error occurred while fetching GitHub data.";
    }
};

export default HandleGithubData;
