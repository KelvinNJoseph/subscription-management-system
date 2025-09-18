import {Router} from 'express';
import {getUsers, getUser, createUser, updateUser, deleteUser} from "../controllers/user.js"

const userRouter = Router();

userRouter.get('/', getUsers);

userRouter.get('/:id', getUser);

userRouter.post('/', createUser);

userRouter.patch('/:id', updateUser);

userRouter.delete('/:id', deleteUser);

export default userRouter;