// app/api/fetch-github-data/route.js
import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbconfig/dbconfig";
connect();

export async function POST(request) {
  const { email } = await request.json();
  const tokenCookie = request.cookies.get("token");
  const token = tokenCookie?.value;

  // Ensure a token and email are provided.
  if (!token) {
    return NextResponse.json({ message: "No token found", success: false }, { status: 401 });
  }
  if (!email) {
    return NextResponse.json({ message: "Email is required", success: false }, { status: 400 });
  }

  try {
    // Verify the JWT token and extract the email
    const decoded = jwt.verify(token, process.env.TOKEN);
    const decodedEmail = decoded.email;

    // Check if the provided email matches the token's email.
    if (email !== decodedEmail) {
      return NextResponse.json({ message: "Invalid email for token", success: false }, { status: 401 });
    }

    // Create a response instance and delete the token cookie.
    const response = NextResponse.json({
      message: "Logged out successfully",
      success: true,
    });
    response.cookies.delete("token", { path: "/" });
    return response;
  } catch (error) {
    console.error("Error during logout:", error.message);
    // Attempt to delete the token cookie in case of an error.
    const response = NextResponse.json({
      error: "Failed to log out user",
      success: false,
    }, { status: 500 });
    response.cookies.delete("token", { path: "/" });
    return response;
  }
}
