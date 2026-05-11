import mongoose from "mongoose";

const promotionSchema = new mongoose.Schema({

  businessId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Business",
    required: true
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  plan: {
    type: String,
    enum: ["normal","intermediate","premium"],
    required: true
  },

  price: Number,

  duration: Number,

  startDate: Date,

  endDate: Date,

  paymentStatus: {
    type: String,
    enum:["pending","paid"],
    default:"pending"
  },

  paymentId:String,

  status:{
    type:String,
    enum:["pending","approved","rejected"],
    default:"pending"
  }

},{timestamps:true});

export default mongoose.model("Promotion",promotionSchema);