import mongoose from "mongoose";

const schema = mongoose.Schema;

const taskSchema = schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
    }
}, {timestamps: true})

const taskModel = mongoose.model('Task', taskSchema);

export default taskModel;