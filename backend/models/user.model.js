import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
 

    },
    fullName: {
        type: String,
        required: true,
    },

    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    followers: [
        {
            type: mongoose.Schema.Types.ObjectId, // 16 characters string
            ref: "User",
            default: [],
        },
    ],following: [
        {
            type: mongoose.Schema.Types.ObjectId, // 16 characters string
            ref: "User",
            default: [],
        },
    ],
    profileimage: {
        type: String,
        default: "",
    },
    coverimage: {
        type: String,
        default: "",
    },
    bio: {
        type: String,
        default: "",
    },

    links: {
        type: String,
        default: "",
    }, 

}, { timestamps: true });

const User = mongoose.model("User", userSchema);
// User.createIndexes();

export default User;

