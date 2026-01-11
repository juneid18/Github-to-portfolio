import User from "@/module/userSchema";
import { NextRequest, NextResponse } from "next/server";
import argon2 from "argon2";
import jwt from "jsonwebtoken";

export async function POST(request = NextRequest) {
  try {
    const reqBody = await request.json();
    const { email, otp } = reqBody;

    // Validate input
    if (!email || !otp) {
      return NextResponse.json({
        message: "Email and OTP are required!",
        success: false,
      });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    // Compare OTP
    const isMatch = await argon2.verify(user.verifyCode, otp);
    if (!isMatch) {
      return NextResponse.json({ message: "Invalid OTP", success: false });
    }

    // Generate JWT token after successful OTP verification
    const tokenData = {
      id: user._id,
      username: user.username,
      email: user.email,
    };
    const token = jwt.sign(tokenData, process.env.TOKEN, { expiresIn: "21d" });
    const expiryTimestamp = new Date(Date.now() + 21 * 24 * 60 * 60 * 1000);

    // Create a response object and set the cookie
    const response = NextResponse.json({
      message: "OTP verification successful!",
      token,
      success: true,
    });
    response.cookies.set("token", token, {
      httpOnly: false,
      secure: false,
      path: "/",             // Cookie available to entire site
      maxAge: 60 * 60 * 24 * 21,
    });
    // Update user document
    user.isVerified = true;
    user.verifyToken = token;
    user.verifyTokenExpiry = expiryTimestamp;
    await user.save();

    return response;
  } catch (error) {
    return NextResponse.json({ message: error.message, success: false }, { status: 500 });
  }
}
