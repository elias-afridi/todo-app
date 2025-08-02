import mongoose from "mongoose"

export const connectDB = async()=>{
    await mongoose.connect("mongodb+srv://elias38:password%4038@cluster0.kuif8ts.mongodb.net/todo-app");
    console.log("DB connected");
}