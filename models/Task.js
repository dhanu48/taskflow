import mongoose from "mongoose";
import { type } from "os";
import { title } from "process";

const {Schema,model} = mongoose;

const taskSchema = new Schema(

    {
        title : { type : String, required : true, trim : true },

        completed : { type : Boolean, default : false}

    },

    {timestamps : true}
);

export default model("Task", taskSchema);