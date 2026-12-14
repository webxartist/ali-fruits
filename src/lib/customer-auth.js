import crypto from 'node:crypto';
import {cookies} from 'next/headers';
const COOKIE='alifruits_customer';
const secret=()=>{const s=process.env.CUSTOMER_SESSION_SECRET||process.env.ADMIN_SESSION_SECRET;if(!s||s.length<32)throw new Error('Set CUSTOMER_SESSION_SECRET (32+ characters) in environment variables.');return s;};
const sign=v=>crypto.createHmac('sha256',secret()).update(v).digest('hex');
export function createCustomerToken(id){const payload=Buffer.from(JSON.stringify({id:String(id),exp:Date.now()+1000*60*60*24*30})).toString('base64url');return `${payload}.${sign(payload)}`;}
export function verifyCustomerToken(token){try{const [p,s]=String(token||'').split('.');const a=Buffer.from(s),b=Buffer.from(sign(p));if(a.length!==b.length||!crypto.timingSafeEqual(a,b))return null;const d=JSON.parse(Buffer.from(p,'base64url').toString());return d.exp>Date.now()?d.id:null;}catch{return null;}}
export async function currentCustomerId(){const c=await cookies();return verifyCustomerToken(c.get(COOKIE)?.value);}
export const customerCookie=COOKIE;
