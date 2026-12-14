import { NextResponse } from 'next/server';import db from '@/lib/db';import Product from '@/models/Product';
export const dynamic='force-dynamic';
export const revalidate=0;
export async function GET(req){try{await db();const {searchParams}=new URL(req.url);const category=searchParams.get('category');const q=searchParams.get('q');const filter={active:true};if(category&&category!=='All')filter.category=category;if(q)filter.name={$regex:q,$options:'i'};const items=await Product.find(filter).sort({featured:-1,createdAt:-1}).lean();return NextResponse.json({items},{headers:{'Cache-Control':'no-store, no-cache, must-revalidate, max-age=0'}});}catch(e){return NextResponse.json({items:[],error:e.message},{status:500,headers:{'Cache-Control':'no-store'}});}}
