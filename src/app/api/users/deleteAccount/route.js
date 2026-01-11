import GithubDataSchema from "@/module/githubDataSchema";
import User from "@/module/userSchema";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request = NextRequest) {
  try {
    const { username } = await request.json();


    if (!username) {
      return NextResponse.json(
        { message: "Username is required" },
        { status: 400 }
      );
    }

    await GithubDataSchema.findOneAndDelete({ username });
    await User.findOneAndDelete({ username });

    const response = NextResponse.json(
      { message: "GitHub data removed, user updated successfully" },
      { status: 200 }
    );
    response.cookies.delete("token");

    return response;
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
