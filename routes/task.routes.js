import express from "express";
import {
  deleteTask,
  getMyTask,
  newTask,
  updateTask,
  updateTitle,
} from "../controllers/task.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.route("/")
  .post(isAuthenticated, newTask)
  .get(isAuthenticated, getMyTask);

router.put("/title/:id",isAuthenticated, updateTitle);  

router.route("/:id")
  .put(isAuthenticated, updateTask)
  .delete(isAuthenticated, deleteTask);


export default router;
