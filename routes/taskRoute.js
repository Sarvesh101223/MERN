import express from 'express'
import { createTask, getTasks, getSingleTask } from '../controllers/taskController.js'

const router = express.Router();

router.post('/', createTask)
router.get('/', getTasks)
router.get('/:id', getSingleTask)

export default router;