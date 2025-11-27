import express from 'express';
import{
    createTask,
    getTask,
    getTaskById,
    updateTask,
    deleteTask,

}from '../controllers/taskController.js';


const router=express.Router();

router.post('/',createTask);
router.get('/',getTask);
router.get('/:id',getTaskById);
router.put('/:id',updateTask);
router.delete('/:id',deleteTask);

export default router;