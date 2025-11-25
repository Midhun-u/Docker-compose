import mongoose from "mongoose"
import 'dotenv/config'

export const connectDB = async () => {

    try {
     
        if(!process.env.MONGODB_URL){
            throw new Error("ENV is missing")
        }
        
        const connection = await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database is connected : " , connection.connection.host)
        
    } catch (error) {
        console.log(error)
    }

}