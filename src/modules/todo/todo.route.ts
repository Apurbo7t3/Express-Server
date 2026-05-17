import { Router } from "express";
import { todoControllers } from "./todo.controller";

const router = Router();

router.get("/", todoControllers.getTodos);

router.post("/", todoControllers.postTodos);

router.get("/:id", todoControllers.getSingleTodo);

router.put("/:id", todoControllers.updateTodo);

router.delete("/:id", todoControllers.deleteTodo);

export const todoRoute = router;
