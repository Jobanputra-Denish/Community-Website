import mongoose from "mongoose";

const businessSchema = new mongoose.Schema({

  user:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  },

  businessName:{
    type:String,
    required:true
  },

  category:{
    type:String,
    required:true
  },

  description:String,

  phone:{
    type:String,
    required:true
  },

  email:String,

  address:String,

  city:String,

  logo:String,

  website:String,

  status:{
    type:String,
    enum:["pending","approved","rejected"],
    default:"pending"
  }

},{timestamps:true});

export default mongoose.model("Business",businessSchema);