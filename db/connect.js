import mongoose from 'mongoose';
import { MONGO_URI, NODE_ENV } from '../config/env.js';

if(!MONGO_URI){
    throw new Error('Please define the MONGODB_URI environment variable inside the .env.<development/production>.local');
}

const connectDb = async () =>{
    try {
        await mongoose.connect(MONGO_URI)
        console.log(`Connected to db in ${NODE_ENV} mode`)
    } catch (error) {
        console.error('Error connecting to db: ', error);
        process.exit(1);
    }
}

export default connectDb;