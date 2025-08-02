import { NextResponse } from "next/server";
import { connectDB } from "../lib/config/db";
import ToDoModel from "../lib/models/ToDoModels";

const loadDB = async ()=>{
    await connectDB();
}

loadDB();

export async function GET(request) {
    const todos = await ToDoModel.find({});
    return NextResponse.json({ToDos:todos});
    
}

export async function POST(request) {

    const {title,description} = await request.json();
    await ToDoModel.create({
        title,
        description
    })
    return NextResponse.json({msg:"ToDo created"})
    
}
export async function DELETE(request) {

    const mongoId = await request.nextUrl.searchParams.get('mongoId');
    await ToDoModel.findByIdAndDelete(mongoId);
    return NextResponse.json({msg:"ToDo Deleted"});
}
export async function PUT(request) {

    const mongoId = await request.nextUrl.searchParams.get('mongoId');
    await ToDoModel.findByIdAndUpdate(mongoId,{
        $set:{
            isCompleted:true
        }
    });
    return NextResponse.json({msg:"ToDo Completed"});
}