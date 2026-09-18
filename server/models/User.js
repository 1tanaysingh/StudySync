import mongoose from 'mongoose'; import bcrypt from 'bcryptjs';
const schema = new mongoose.Schema({ username:{type:String,required:true,trim:true,minlength:2}, email:{type:String,required:true,unique:true,lowercase:true,trim:true}, password:{type:String,required:true,minlength:6}, bio:{type:String,default:''}, avatar:{type:String,default:''}, dailyGoal:{type:Number,default:2}, theme:{type:String,enum:['light','dark','system'],default:'system'}, notifications:{type:Boolean,default:true}, resetPasswordToken:String, resetPasswordExpires:Date, streak:{current:{type:Number,default:0},longest:{type:Number,default:0},lastActive:{type:Date}} },{timestamps:true});
schema.pre('save',async function(next){ if(!this.isModified('password')) return next(); this.password=await bcrypt.hash(this.password,12); next(); });
schema.methods.matchPassword=function(password){return bcrypt.compare(password,this.password)};
export default mongoose.model('User',schema);
