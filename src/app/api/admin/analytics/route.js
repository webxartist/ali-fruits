import {NextResponse} from 'next/server';
import db from '@/lib/db';
import Order from '@/models/Order';
import Product from '@/models/Product';
import Customer from '@/models/Customer';
import Review from '@/models/Review';
import Enquiry from '@/models/Enquiry';
import {requireAdmin} from '@/lib/auth';

const money = value => Math.round((Number(value)||0)*100)/100;
export async function GET(req){
  try {
    await requireAdmin(); await db();
    const {searchParams}=new URL(req.url); const days=Math.min(90,Math.max(7,Number(searchParams.get('days'))||7));
    const now=new Date(); const start=new Date(now); start.setHours(0,0,0,0); start.setDate(start.getDate()-(days-1));
    const [orders,products,customers,reviews,enquiries]=await Promise.all([
      Order.find({}).sort({createdAt:-1}).lean(),Product.countDocuments({}),Customer.countDocuments({}),Review.countDocuments({}),Enquiry.countDocuments({status:'New'})
    ]);
    const inRange=orders.filter(o=>o.createdAt&&new Date(o.createdAt)>=start);
    const delivered=orders.filter(o=>o.status==='Delivered');
    const collected=orders.filter(o=>o.paymentStatus==='Paid'&&o.status!=='Cancelled'&&o.status!=='Returned');
    const pendingCod=orders.filter(o=>(o.paymentStatus==='Pending'||o.paymentStatus==='Pay on delivery')&&o.status!=='Cancelled'&&o.status!=='Returned');
    const dayKeys=[]; for(let i=0;i<days;i++){const d=new Date(start);d.setDate(start.getDate()+i);dayKeys.push(d.toISOString().slice(0,10));}
    const series=dayKeys.map(key=>{const rows=inRange.filter(o=>new Date(o.createdAt).toISOString().slice(0,10)===key);return {date:key,label:new Date(`${key}T12:00:00`).toLocaleDateString('en-IN',{day:'2-digit',month:'short'}),orders:rows.length,sales:money(rows.reduce((s,o)=>s+Number(o.total||0),0)),collected:money(rows.filter(o=>o.paymentStatus==='Paid').reduce((s,o)=>s+Number(o.total||0),0))};});
    const statusCounts={}; for(const o of orders){const key=o.status||'New';statusCounts[key]=(statusCounts[key]||0)+1;}
    const sum=rows=>money(rows.reduce((s,o)=>s+Number(o.total||0),0));
    return NextResponse.json({periodDays:days,generatedAt:now.toISOString(),summary:{totalOrders:orders.length,periodOrders:inRange.length,periodSales:sum(inRange),deliveredOrders:delivered.length,deliveredValue:sum(delivered),collectedRevenue:sum(collected),pendingCod:sum(pendingCod),pendingCodOrders:pendingCod.length,averageOrderValue:orders.length?money(sum(orders)/orders.length):0,products,customers,reviews,unreadEnquiries:enquiries},statusCounts,series,recentOrders:orders.slice(0,6).map(o=>({id:String(o._id),orderNumber:o.orderNumber,total:o.total,status:o.status,createdAt:o.createdAt,customer:o.customer?.name||'Customer'}))});
  }catch(e){return NextResponse.json({error:e.status===401?'Unauthorized':e.message},{status:e.status||500});}
}
