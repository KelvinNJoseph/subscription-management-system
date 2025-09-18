import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";
import User from "../models/user.js";
import { StatusCodes } from "http-status-codes";

export const signUp = async (req, res, next) =>{
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const {name, email, password} = req.body;

        const existingUser = await User.findOne({email});
        if(existingUser){
            const error = new Error('User already exists');
            error.statusCode = StatusCodes.CONFLICT;
            throw error;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUsers = await User.create([{name, email, password: hashedPassword}], {session});

        const token = jwt.sign({userId: newUsers[0]._id}, JWT_SECRET, {expiresIn: JWT_EXPIRES_IN});
    
        await session.commitTransaction();
        session.endSession();

        res.status(StatusCodes.CREATED).json({
            success: true,
            message: 'User created',
            data: {
                token,
                user: newUsers[0]
            }
        })
        
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        next(error)
    }
}
export const signIn = async(req, res, next) =>{
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});

        if (!user){
            const error = new Error("User not found");
            error.statusCode = StatusCodes.NOT_FOUND;
            throw error;
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if(!isPasswordValid){
            const error = new Error("Invalid password");
            error.statusCode = StatusCodes.UNAUTHORIZED;
            throw error;
        }

        const token = jwt.sign({ userId: user._id }, JWT_SECRET, {
          expiresIn: JWT_EXPIRES_IN,
        });
        
        res.status(StatusCodes.OK).json({
            success: true,
            message: "User signed in successfully",
            data: {
                token, 
                user
            }
        })

    } catch (error) {
        next(error)
    }
}
export const signOut = (req, res, next) =>{

}