import mongoose from 'mongoose';
let cache = global.mongoose;
if (!cache) cache = global.mongoose = { conn: null, promise: null };
export default async function db() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is missing');
  if (cache.conn) return cache.conn;
  if (!cache.promise) cache.promise = mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false, maxPoolSize: 10, minPoolSize: 1, serverSelectionTimeoutMS: 8000, socketTimeoutMS: 45000 });
  try { cache.conn = await cache.promise; } catch (e) { cache.promise = null; throw e; }
  return cache.conn;
}
