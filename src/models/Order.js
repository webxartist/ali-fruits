import mongoose from 'mongoose';
const OrderSchema = new mongoose.Schema({
 orderNumber:{type:String,unique:true,index:true}, customerId:{type:String,index:true}, customer:{name:String,email:String,phone:String},
 address:{line1:String,line2:String,city:String,state:String,pincode:String},
 items:[{productId:String,name:String,quantity:Number,unit:String,price:Number,image:String}],
 subtotal:Number,deliveryFee:Number,total:Number,
 paymentMethod:{type:String,enum:['COD'],default:'COD'},
 paymentStatus:{type:String,enum:['Pending','Paid','Failed','Refunded','Pay on delivery'],default:'Pending'},
 paymentId:String,utr:String,paymentVerifiedAt:Date,
 status:{type:String,enum:['New','Confirmed','Processing','Packed','Out for delivery','Delivered','Cancelled','Returned'],default:'New'},
 trackingCode:String,deliveryPartner:String,estimatedDelivery:Date,notes:String,
 statusHistory:[{status:String,note:String,at:{type:Date,default:Date.now}}]
},{timestamps:true});
export default mongoose.models.Order || mongoose.model('Order',OrderSchema);
