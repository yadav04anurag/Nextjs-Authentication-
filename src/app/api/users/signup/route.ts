import { NextResponse ,NextRequest} from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/dbConfig/dbConfig';
import User from '@/models/userModel';
import {sendEmail} from '@/helpers/mailer';
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const body = await req.json();
    const { username, email, password } = body;

    if (!username || !email || !password) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    

    const newUser = new User({
      username,
      email,
      password: hashedPassword
    });

    await newUser.save();
    // send the verification mail to the user 
    await sendEmail({email,emailType:"VERIFY",userId:newUser._id});

    return NextResponse.json({
      message: 'User registered successfully. Please verify your email.',
    }, { status: 201 });

  } catch (error) {
    console.error('Signup Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
