// app/api/fetch-github-data/route.js
import User from "@/module/userSchema";
import axios from "axios";
import { connect } from "@/dbconfig/dbconfig";
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";
import GithubData from "@/module/githubDataSchema";
connect();
export async function POST(request = NextRequest) {
  const { username, template } = await request.json();
  const tokenCookie = request.cookies.get("token");
  const token = tokenCookie?.value;

  if (!token) {
    return NextResponse.json({ message: "No token found", success: false });
  }
  if (!username || !template) {
    return NextResponse.json({
      message: "Username and template is required",
      status: 400,
    });
  }
  try {
    // Verify JWT token and extract email
    const decoded = jwt.verify(token, process.env.TOKEN);
    const email = decoded.email;
    // Check for cached data (e.g., less than 1 hour old)
    const existingData = await GithubData.findOne({email});
    if (existingData && Date.now() - new Date(existingData.updatedAt) < 3600000) {
      return NextResponse.json({
        data: existingData,
        status: 200
      });
    }

    // Fetch GitHub data with axios
    const userRes = await axios.get(
      `https://api.github.com/users/${username}`,
      {
        headers: { Accept: "application/vnd.github+json" },
      }
    );

    // Immediately update the user's username to the GitHub username
    await User.findOneAndUpdate({ email }, { username });

    const reposRes = await axios.get(
      `https://api.github.com/users/${username}/repos`,
      {
        headers: { Accept: "application/vnd.github+json" },
      }
    );
    // Update user's record to mark that GitHub data is linked
    await User.findOneAndUpdate({ email }, { gitLinked: true });

    const githubData = {
      username,
      userData: userRes.data,
      repos: reposRes.data,
      template,
      updatedAt: new Date(),
    };
    // Check if username is already used by another email
    const usernameTaken = await GithubData.findOne({ username, email: { $ne: email } });
    if (usernameTaken) {
      return NextResponse.json({
        error: "Username is already taken by another user.",
        status: 409,
      });
    }

    // Proceed with upsert
    const updatedGithubData = await GithubData.findOneAndUpdate(
      { email }, // Filter by email
      {
        $set: {
          email,
          username,
          userData: githubData.userData,
          repos: githubData.repos,
          template: githubData.template,
          updatedAt: new Date(),
        },
      },
      {
        upsert: true, // Create if not exists
        new: true, // Return updated document
        runValidators: true, // Ensure schema validation
      }
    );
    
    // If GitHub data was successfully saved, update gitLinked and set username to GitHub username
    if (updatedGithubData) {
      await User.findOneAndUpdate({ email }, { gitLinked: true, username });
      console.log("gitLinked and username set to GitHub username for user:", email);
    }
    return NextResponse.json({
      data: updatedGithubData,
      status: 200,
    });
  } catch (error) {
    console.error("Error fetching GitHub data:", error.message);
    const status = error.response?.status || 500;
    const message = status === 404 ? "User not found" : "Failed to fetch data";
    return NextResponse.json({
      error: message,
      status,
    });
  }
}
