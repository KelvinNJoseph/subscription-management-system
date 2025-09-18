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
        const user = await User.findById({ id }).select('-password');

         if (!user) {
           return res
             .status(StatusCodes.NOT_FOUND)
             .json({ success: false, message: "User not found" });
         }

        res.status(StatusCodes.OK).json({success: true, data: user})
    } catch (error) {
        next(error)
    }
}

export const createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);

    res.status(StatusCodes.CREATED).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const updatedUser = await User.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
      select: "-password",
    });

    if (!updatedUser) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ success: false, message: "User not found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ success: false, message: "User not found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    next(error);

  }
}