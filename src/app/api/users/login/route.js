import { connect } from "@/dbconfig/dbconfig";
import User from "@/module/userSchema";
import { NextRequest, NextResponse } from "next/server";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import GenerateOtp from "@/app/utils/GenerateOtp";
import { sendmail } from "@/helper/mailer";

connect();

export async function POST(request = NextRequest) {
  try {
    const reqBody = await request.json(); //geting request body
    const { email } = reqBody; // taking email and password from request body
    console.log(reqBody);

    const user = await User.findOne({ email }); //finding the similer email in db
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    const otp = GenerateOtp();
    const hashedOtp = await argon2.hash(otp);

    // Save OTP in DB
    user.verifyCode = hashedOtp;
    await User.findOneAndUpdate({ email }, { verifyCode: hashedOtp });

    //send otp vai email
    await sendmail({email, otp});

    // sending responce
    if (user) {
      return NextResponse.json({
        message: "OTP sent successfully. Please verify to continue.",
        email: user.email,
        success: true,
      });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
