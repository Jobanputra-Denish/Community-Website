import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ["Business", "Technology", "Sport", "Politics", "Education", "Local"],
        required: true
    },
    image: {
        type: String
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    status: {
        type: String,
        enum: ["draft", "published", "archived"],
        default: "draft"
    },

    views: {
        type: Number,
        default: 0
    },
    viewsBy: [
        { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    ],
    likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ],

    isBreaking: {
        type: Boolean,
        default: false
    }
},
    {
        timestamps: true
    }
);

export default mongoose.model("News", newsSchema);