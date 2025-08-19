import mongoose from "mongoose";
import taskModel from "../models/taskModel.js";

//Create a task - POST method:
export const createTask = async(req, res) => {
    const {title, description} = req.body;

    try{
        const task = await taskModel.create({title, description})
        res.status(200).json(task)
    } catch(e) {
        res.status(400).json({error: e.message})
    }
}

//Get all tasks - GET method:
export const getTasks = async(req, res) => {
    try{
        const tasks = await taskModel.find({})
        res.status(200).json(tasks)
    } catch(e) {
        res.status(400).json({error: e.message})
    }
}

//Get single task by Id - GET method:
export const getSingleTask = async(req, res) => {
    const {id} = req.params;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({message: 'Task not found'})
    }

    try{
        const task = await taskModel.findById(id)
        res.status(200).json(task)
    } catch(e) {
        res.status(400).json({error: e.message})
    }
}