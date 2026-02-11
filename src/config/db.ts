import mongoose from "mongoose";
import colors from "colors";

export const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.DATABASE_URL);
        const url = `${connection.connection.host}:${connection.connection.port}`;
        console.log(colors.green.bold(`Connected to MongoDB at ${url}`));
        
    } catch (error) {
        console.error(colors.red.bold(`Error connecting to MongoDB: ${error}`));
        process.exit(1);
    }
}