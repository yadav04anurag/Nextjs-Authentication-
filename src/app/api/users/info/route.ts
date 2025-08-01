import { NextResponse} from "next/server";
import { tokenVerification } from "@/helpers/verifyToken";
import connectDB from "@/dbConfig/dbConfig";
import User from "@/models/userModel";

export async function GET() {
  try {
    await connectDB();

    const result = await tokenVerification();

    if (!result || !("_id" in result)) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // const user = await User.findById(result._id).select("-password "); // exclude password
    const user = await User.findById(result._id).select("username email isVerified isAdmin");

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "User fetched successfully",
      user,
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json(
      {
        message: `Failed to fetch user info: ${
          error instanceof Error ? error.message : String(error)
        }`,
      },
      { status: 500 }
    );
  }
}

