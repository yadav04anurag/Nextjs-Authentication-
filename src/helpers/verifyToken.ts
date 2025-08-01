import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt, { JwtPayload } from "jsonwebtoken";

interface TokenPayload extends JwtPayload {
  userId: string;
  email: string;
}

interface result {
    _id:string,
    email:string
}
export async function tokenVerification(){
  try {
    const cookieStore =  await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ message: "Token not found" }, { status: 401 });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return NextResponse.json({ message: "JWT secret not set" }, { status: 500 });
    }

    const payload = jwt.verify(token, secret) as TokenPayload;

    const isExpired = payload.exp && payload.exp < Date.now() / 1000;
    if (isExpired) {
      return NextResponse.json({ message: "Token expired" }, { status: 401 });
    }

    
    return {
      _id: payload.userId,
      email: payload.email,
    } as result;
     
  } catch (error) {
    return NextResponse.json(
      {
        message: `Token verification failed: ${
          error instanceof Error ? error.message : String(error)
        }`,
      },
      { status: 400 }
    );
  }
}