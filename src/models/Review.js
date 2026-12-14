import mongoose from 'mongoose';
const ReviewSchema=new mongoose.Schema({productId:{type:String,index:true},productName:String,orderNumber:String,customerName:String,rating:{type:Number,min:1,max:5,required:true},title:String,image:{type:String,default:""},comment:{type:String,required:true},verifiedPurchase:{type:Boolean,default:false},approved:{type:Boolean,default:false}},{timestamps:true});
ReviewSchema.index({productId:1,orderNumber:1},{unique:true});
export default mongoose.models.Review||mongoose.model('Review',ReviewSchema);
