import {NextResponse} from 'next/server';
export async function POST(){return NextResponse.json({error:'Password registration has been replaced. Use mobile OTP account creation.'},{status:410});}
