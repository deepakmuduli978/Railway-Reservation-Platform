const mongoose = require('mongoose');

const connectDB = async () => {
    try{
        const conn = await mongoose.connect(process.env.MONGO_URL||'mongodb://127.0.0.1:27017/railway-reservation');
        console.log(`MongoDB Connected:${conn.connection.host}`);
    }catch(err){
        console.error(`datbase connection eroor:${err.message}`);
        process.exit(1);
    }
}

module.exports = connectDB;
