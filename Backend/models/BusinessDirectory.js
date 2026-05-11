import mongoose from "mongoose";
import validator from "validator";

const directorySchema = new mongoose.Schema(
  {
    businessName: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["Technical", "Non-Technical"],
    },

    city: {
      type: String,
      required: true,
      enum: ["Rajkot", "Ahmedabad"],
    },

    description: {
      type: String,
    },

    phone: {
      type: String,
      required: true,
      validate: [validator.isMobilePhone, "Invalid phone number"],
    },

    address: {
      type: String,
      required: true,
    },

    website: {
      type: String,
      validate: [validator.isURL, "Invalid website URL"],
    },

    logo: {
      type: String,
      required: true,
    },

    coverImage: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    views: {
      type: Number,
      default: 0,
    },

    isHidden: {
      type: Boolean,
      default: false,
    },

  },
  { timestamps: true }
);

export default mongoose.model("Directory", directorySchema);
