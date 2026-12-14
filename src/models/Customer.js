import mongoose from 'mongoose';
const CustomerSchema=new mongoose.Schema({name:{type:String,required:true,trim:true},phone:{type:String,required:true,unique:true,index:true},email:{type:String,default:''},addresses:[{label:String,line1:String,line2:String,city:String,state:String,pincode:String,isDefault:{type:Boolean,default:false}}],wishlist:[{type:String}],active:{type:Boolean,default:true}},{timestamps:true});
export default mongoose.models.Customer||mongoose.model('Customer',CustomerSchema);
