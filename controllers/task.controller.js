 import ErrorHandler from "../middlewares/error.middleware.js";
import { Task } from "../models/task.model.js";

export const newTask = async (req, res, next) => {
  try {
    const { title } = req.body;

    await Task.create({ title, user: req.user });

    res.status(200).json({
      success: true,
      message: "Task added successfully",
    });
  } catch (error) {
    next(error);
  }
};

export const getMyTask = async (req, res, next) => {
  try {
    const myTasks = await Task.find({ user: req.user._id });

    res.status(200).json({
      success: true,
      myTasks,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id);

    if (!task) return next(new ErrorHandler("Task not found", 404));

    task.isCompleted = !task.isCompleted;
    await task.save();

    res.status(200).json({
      success: true,
      message: "Task Updated",
    });
  } catch (error) {
    next(error);
  }
};

export const updateTitle = async (req, res, next) => {
  try{
    const { id } = req.params;
    const { title } = req.body; 

    const task = await Task.findById(id);

    if(!task) return next(new ErrorHandler("Task not found", 404));

    task.title = title;
    await task.save();

    res.status(200).json({
      success: true,
      message: "Title of Task Updated"
    });
  }catch(error){
    next(error);
  }
}

export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await Task.findById(id);

    if (!task) return next(new ErrorHandler("Task not found", 404));
    await task.deleteOne();

    res.status(200).json({
      success: true,
      message: "Task Deleted!",
    });
  } catch (error) {
    next(error);
  }
};
