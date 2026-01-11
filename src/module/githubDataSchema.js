import mongoose from "mongoose";

const githubDataSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  userData: { type: Object, required: true },
  repos: { type: Array, required: true },
  template: {type: String, required: true}, 
  isDeactivate: {type: Boolean, default:false},
  updatedAt: { type: Date, default: Date.now },
});
export default mongoose.models.GithubData ||
  mongoose.model("GithubData", githubDataSchema);
