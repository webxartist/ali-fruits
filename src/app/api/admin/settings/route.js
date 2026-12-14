export const dynamic='force-dynamic';
export const revalidate=0;
import {NextResponse} from 'next/server';import db from '@/lib/db';import Setting from '@/models/Setting';import {requireAdmin} from '@/lib/auth';
export async function GET(){try{await requireAdmin();await db();let settings=await Setting.findOne({key:'global'}).lean();return NextResponse.json({settings},{headers:{'Cache-Control':'no-store, no-cache, must-revalidate, max-age=0'}});}catch(e){return NextResponse.json({error:e.status===401?'Unauthorized':e.message},{status:e.status||500});}}
export async function PUT(req){try{await requireAdmin();await db();const settings=await Setting.findOneAndUpdate({key:'global'},{$set:await req.json()},{new:true,upsert:true,setDefaultsOnInsert:true});return NextResponse.json({settings},{headers:{'Cache-Control':'no-store, no-cache, must-revalidate, max-age=0'}});}catch(e){return NextResponse.json({error:e.status===401?'Unauthorized':e.message},{status:e.status||500});}}
