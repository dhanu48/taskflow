import {Router} from "express";
import Task from "../models/Task.js";

const router = Router();

//Get tasks
router.get("/",async(req,res)=>{

    try{
        
        const tasks = await Task.find().sort({ createdAt:-1});

        res.json(tasks);

    }
    catch(err){

        res.status(500).json({message:"Error fetching tasks"});
    }
});

//Creating new task
router.post("/",async(req,res)=>{

    try{

        const {title} = req.body;

        if(!title){

            return res.status(400).json({message: "Title is required"});

        }
        const task = await Task.create({title});

        res.status(201).json(task);

    }

    catch(err){

        res.status(500).json({message: "Error while creating task"});

    }
});

//Toogle
router.patch("/:id",async(req,res)=>{

    try{

        const {id} = req.params;

        const task = await Task.findById(id);

        if (!task) return res.status(404).json({message: "Task not found"});

        task.completed = !task.completed;

        await task.save();
        
        res.json(task);
        
    }
    catch(err){

        res.status(500).json({message:"Error while updating task"});

    }

});

//Delete task
router.delete("/:id", async(req,res)=>{

    try{

        const {id} = req.params;

        await Task.findByIdAndDelete(id);

        res.json({message: "Task Deleted"});
    }
    catch(err){

        res.status(500).json({message:"Error while deleting task"})
    }

});

export default router;