import { connect } from "@/dbconfig/dbconfig";
import { NextRequest, NextResponse } from "next/server";
import GithubDataSchema from "@/module/githubDataSchema";

connect();

export async function POST(request = NextRequest) {
  try {
    const { email, selectedTemplate } = await request.json(); // taking email and password from request body

    const gitData = await GithubDataSchema.findOne({ email }); //finding the similer email in db
    if (!gitData) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Save Template in DB
    await GithubDataSchema.findOneAndUpdate({ email }, { template: selectedTemplate });

    // sending responce
    if (gitData) {
      return NextResponse.json({
        message: "Template has been changed",
        success: true,
      });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
