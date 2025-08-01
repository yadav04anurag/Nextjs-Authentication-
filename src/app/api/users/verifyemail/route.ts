import connectDB from '@/dbConfig/dbConfig';
import { NextResponse, NextRequest } from 'next/server';
import User from '@/models/userModel';

export async function GET(req: NextRequest) {
  await connectDB();

  try {
    const token =  req.nextUrl.searchParams.get('token'); // Extract from URL like ?token=abc123
    //console.log('Token:', token);

    if (!token) {
      return NextResponse.json({ error: "Token doesn't exist" }, { status: 400 });
    }

    // Find user with matching verifyToken and check expiry
    const user = await User.findOne({
      verifyToken: token,
      verifyTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 });
    }

    // Mark user as verified and clear token fields
    user.isVerified = true;
    user.verifyToken = null;
    user.verifyTokenExpiry = null;
    await user.save();

    return NextResponse.json({ message: 'Email verified successfully' }, { status: 200 });
  } catch (error) {
    console.error('Verification Email Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
