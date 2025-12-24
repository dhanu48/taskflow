import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

//Middleware
app.use(cors());
app.use(express.json());

//Static frontend
app.use(express.static(path.join(__dirname,"public")));

//API routes
app.use("/api/tasks",taskRoutes)

//MongoDB connect

async function start(){

    try{

        await mongoose.connect(process.env.MONGO_URI);

        app.listen(PORT,()=>{

            console.log(`Server is running at http://localhost:${PORT}`);

        });

    }

    catch(err){

        console.error("MongoDB connection error", err.message);

    }

    finally{

        console.log("MongoDB connected succesfully");

    }
}

start();
