import mongoose from 'mongoose';

const MONGODB_URL = process.env.MONGODB_URL;

let isConnected = false;


const dbconnect = async () => {
    // to handle edge case of multiple connections in dev mode
    if(isConnected){
        console.log('MongoDB is already connected');
        return;
    }

    try {
  const db =   await mongoose.connect(MONGODB_URL);
   isConnected =  db.connections[0].readyState===1;
    console.log('MongoDB connected successfully',db);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
};

export default dbconnect;