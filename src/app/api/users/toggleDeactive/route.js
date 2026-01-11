import { connect } from "@/dbconfig/dbconfig";
import GithubDataSchema from "@/module/githubDataSchema";
import { NextRequest, NextResponse } from "next/server";

connect();

export async function POST(request = NextRequest) {
  try {
    const { username } = await request.json();

    if (!username) {
      return NextResponse.json(
        { message: "Username is required" },
        { status: 400 }
      );
    }

    // Use an update pipeline to toggle the boolean field.
    const updatedData = await GithubDataSchema.findOneAndUpdate(
      { username },
      [{ $set: { isDeactivate: { $not: "$isDeactivate" } } }],
      { new: true }
    );

    if (!updatedData) {
      return NextResponse.json(
        { message: "GitHubData not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: `User ${username}'s deactivation status has been set to ${updatedData.isDeactivate}`,
        isDeactivate: updatedData.isDeactivate,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error toggling isDeactivate:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
