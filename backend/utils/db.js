import mongoose from "mongoose";

const connectDB = async() => {
    try{
        await mongoose.connect("mongodb://localhost:27017/job");
        console.log("MongoDB Connected Succesfully!");
    }catch(error){
        console.log(error);
    }
}

export default connectDB;