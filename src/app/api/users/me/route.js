import { connect } from "@/dbconfig/dbconfig";
import User from "@/module/userSchema";
import { NextRequest, NextResponse } from "next/server";

connect();
export async function POST(request = NextRequest) {
  try {
    // Extraction token
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ message: "No email found", success: false });
    }

    const user = await User.findOne({email});
    // checking is user avalible
    if (!user) {
      return NextResponse.json({ message: "User not found", success: false });
    }
    // sending next Responce message
    return NextResponse.json({
      message: "User found",
      data: user,
    });
  } catch (error) {
    throw new Error(error.message);
  }
}
