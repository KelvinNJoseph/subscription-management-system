import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "User Name is required"],
    trim: true,
    minlength: 4,
    maxlength: 50,
  },
  email: {
    type: String,
    required: [true, "User Email is required"],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email address"],
  },
  passwprd: {
    type: String,
    required: [true, "User Password is required"],
    minlength: 6
  }
 },{timestamps: true});

 const User = mongoose.model('User', userSchema);

 export default User;