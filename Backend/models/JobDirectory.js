import mongoose from 'mongoose';
import validator from "validator";

const jobSchema = new mongoose.Schema({

    jobTitle: {
        type: String,
        required: true,
        trim: true,
    },
    jobType: {
        type: String,
        required: true,
        enum: ["Full-Time", "Part-Time", "Internship", "Contract"],
    },
    description: {
        type: String,
    },
    companyName: {
        type: String,
        required: true,
        trim: true,
    },
    coverImage: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true,
        enum: ["Rajkot", "Ahmedabad", "Surat", "Vadodara"],
    },
    locationDetails: {
        type: String,
        required: true,
        enum: ["Onsite", "Remote", "Hybrid"],
    },
    education: {
        type: String,
        required: true,
    },
    skill: {
        type: String,
        required: true,
    },
    appDead: {
        type: String,
        required: true,
    },
    applyurl: {
        type: String,
        validate: [validator.isURL, "Invalid website URL"],
        required: true

    },
    status: {
        type: String,
        enum: ["pending", "approve", "reject", "expire"],
        default: "pending",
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

export default mongoose.model("Job", jobSchema)