import {NextResponse} from 'next/server';import db from '@/lib/db';import Setting from '@/models/Setting';
export const dynamic='force-dynamic';
export const revalidate=0;
export async function GET(){try{await db();const settings=await Setting.findOne({key:'global'}).lean();return NextResponse.json({settings:settings||{siteName:'AliFruits',upiId:'',deliveryFee:30,freeDeliveryAbove:499,banners:[]}},{headers:{'Cache-Control':'no-store, no-cache, must-revalidate, max-age=0'}});}catch(e){return NextResponse.json({settings:{},error:e.message},{status:200});}}
