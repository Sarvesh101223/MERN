import express from 'express';
import 'dotenv/config.js';
import mongoose from 'mongoose';
import router from './routes/taskRoute.js';

const app = express();

//Middleware: 
app.use((req, res, next) => {
    console.log(`Path: ${req.path} || Method: ${req.method}`)
    next();
});

app.use(express.json())

//DB connection:
mongoose.connect(process.env.MONGO_URI).then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`DB connected successfully || Server running on ${process.env.PORT}`)
    })
}).catch(err => console.log(err))


//Base route:
app.use('/api/tasks', router)