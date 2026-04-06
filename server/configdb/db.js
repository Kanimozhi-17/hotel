import mongoose from "mongoose";

const connectDB = async () => {
    try {   
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database Connected")
    }catch(err){
        console.log("Got Error when connecting MongoDB", err)
        process.exit(1)
    }
}

export default connectDB