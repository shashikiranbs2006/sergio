import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

export async function POST() {
  try {
    auth().protect();
    return NextResponse.redirect(new URL('/entry', process.env.NEXT_PUBLIC_CLERK_SIGN_IN_URL || 'http://localhost:3000'));
  } catch (error) {
    return NextResponse.json({ error: 'Failed to sign out' }, { status: 500 });
  }
}
