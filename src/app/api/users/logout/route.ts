import { NextResponse } from 'next/server';
import { cookies } from "next/headers";
export async function POST() {
    try {
        // Get the token from cookies
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;

        if (token) {
            // Expire and delete the token cookie
            const response = NextResponse.json({ message: 'Logged out successfully' });
            const expired= cookieStore.set('token',token, { maxAge: 0 });
            console.log(expired);
            response.cookies.delete('token');
            return response;
        } else {
            return NextResponse.json({ message: 'No token found' }, { status: 400 });
        }
    } catch (error) {
        return NextResponse.json({ message: 'Logout failed', error: (error as Error).message }, { status: 500 });
    }
}