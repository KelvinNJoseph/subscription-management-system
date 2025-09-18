import jwt from "jsonwebtoken";
import {JWT_SECRET} from "../config/env.js"
import { StatusCodes } from "http-status-codes";
import User from "../models/user.js";

const authorize = async(req, res, next) =>{
    try {
        let token;

        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
            token = req.headers.authorization.split(' ')[1];
        }
        if (!token){
            return res.status(StatusCodes.UNAUTHORIZED).json({
              message: "Unauthorized",
            });
        }

        const decoded = jwt.verify(token, JWT_SECRET)

        const user = await User.findById(decoded.userId)

        if (!user){
            return res.status(StatusCodes.UNAUTHORIZED).json({
               message: "Unauthorized",
             });
        }
        req.user = user;

        next();
    } catch (error) {
        return res.status(StatusCodes.UNAUTHORIZED).json({
            message: "Unauthorized",
            error: error.message
        })
    }
}

export default authorize;