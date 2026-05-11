import mongoose from "mongoose";
import validator from "validator";

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        category: {
            type: String,
            required: true,
            enum: ["Business", "Education", "Tech"],
        },
        eventDate: {
            type: Date,
            required: true,
        },
        contactEmail: {
            type: String,
            required: true,
        },
        contactPhone: {
            type: String,
            required: true,
            validate: [validator.isMobilePhone, "Invalid phone number"],
        },

        description: {
            type: String,
            required: true
        },
        city: {
            type: String,
            required: true,
            enum: ["Rajkot", "Ahmedabad"],
        },
        address: {
            type: String,
            required: true,
        },

        eventImage: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            enum: ["pending", "approved", "rejected"],
            default: "pending"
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

export default mongoose.model("Event", eventSchema);
