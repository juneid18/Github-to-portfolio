import { connect } from "@/dbconfig/dbconfig";
import GithubDataSchema from "@/module/githubDataSchema";
import { NextRequest, NextResponse } from "next/server";

connect();
export async function POST(request = NextRequest) {
  try {
    // Extraction token
    const payload = await request.json();
    // Ensure username is a string
    const username =
      typeof payload.username === "object" && payload.username.username
        ? payload.username.username
        : payload.username;

    if (!username) {
      return NextResponse.json({ message: "No username found", success: false });
    }

    const GithubData = await GithubDataSchema.findOne({username});
    // checking is user avalible
    if (!GithubData) {
      return NextResponse.json({ message: "Github Data not found", success: false });
    }
    // sending next Responce message
    return NextResponse.json({
      message: "Github Data found",
      data: GithubData,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
