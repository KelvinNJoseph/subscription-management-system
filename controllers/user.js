import User from "../models/user.js";
import { StatusCodes } from "http-status-codes";

export const getUsers = async (req, res, next) =>{
    try {
        const users = await User.find();

        res.status(StatusCodes.OK).json({success: true, data: users})
    } catch (error) {
        next(error)
    }
}

export const getUser = async (req, res, next) =>{
    try {
        const {id} = req.params
        const user = await User.findOne({ _id: id }).select('-password');

        if(!user) {
            const error = new Error("User not found");
            error.statusCode = StatusCodes.NOT_FOUND;
            throw error;
        }

        res.status(StatusCodes.OK).json({success: true, data: user})
    } catch (error) {
        next(error)
    }
}