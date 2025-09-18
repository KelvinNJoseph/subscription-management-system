import express from 'express';
import cookieParser from 'cookie-parser';
import {PORT} from './config/env.js'
import userRouter from './routes/user.js';
import authRouter from './routes/auth.js';
import subscriptionRouter from './routes/subscription.js';
import connectDb from './db/connect.js';
import errorMiddleware from './middlewares/error.js';
import arcjetMiddlware from './middlewares/arcjet.js'
 
const app = express ();

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
app.use(arcjetMiddlware);


app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter );
app.use('/api/v1/subscriptions', subscriptionRouter)

app.use(errorMiddleware);

app.get('/', (req, res) => {
    res.send('Welcome to the Subcription Tracker API')
})

const start = async() =>{
    await connectDb();
    app.listen(PORT, () =>
      console.log(`Subcription Tracker API is listening on port ${PORT}....`)
    );
}

start();

export default app;