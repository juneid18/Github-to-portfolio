import User from '@/module/userSchema';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connect } from '@/dbconfig/dbconfig';
connect()
export async function POST(request) {
  try {
    // Verify database connection first

    // Parse JSON only if content exists
    const text = await request.text();
    if (!text) {
      return NextResponse.json(
        { error: "Request body is empty" },
        { status: 400 }
      );
    }

    const reqBody = JSON.parse(text);
    const { name, email, password } = reqBody;

    // Validate required fields
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Check existing user by email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 409 }
      );
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save user
    const newUser = new User({ name, email, password: hashedPassword });
    const savedUser = await newUser.save();

    return NextResponse.json({
      success: true,
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email
      }
    }, { status: 201 });

  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { 
        error: error.message || "Server error",
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}