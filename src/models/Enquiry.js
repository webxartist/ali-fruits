import mongoose from 'mongoose';
const EnquirySchema=new mongoose.Schema({name:{type:String,required:true,trim:true},phone:{type:String,required:true,trim:true},email:{type:String,default:''},subject:{type:String,default:'General enquiry'},message:{type:String,required:true},status:{type:String,enum:['New','Contacted','Resolved'],default:'New'}},{timestamps:true});
export default mongoose.models.Enquiry||mongoose.model('Enquiry',EnquirySchema);
