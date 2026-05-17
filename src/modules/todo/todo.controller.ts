import { Request, Response } from "express";
import { pool } from "../../config/db";
import { todoServices } from "./todo.service";

const getTodos = async (req: Request, res: Response) => {
  try {
    const result = await todoServices.getTodos();
    res.status(200).json({
      sucess: true,
      message: "get request successful",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request failed",
      error: error.message,
    });
  }
};

const postTodos = async (req: Request, res: Response) => {
  try {
    const { user_id, title } = req.body;
    const result = await todoServices.postTodos(user_id, title);
    res.status(201).json({
      sucess: true,
      message: "post request sucessful",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "todo creation failed",
      error: error.message,
    });
  }
};

const getSingleTodo = async (req: Request, res: Response) => {
  try {
    const result = await todoServices.getSingleTodo(req.params.id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        sucess: false,
        message: "No todo found",
        data: result.rows,
      });
    }
    res.status(200).json({
      sucess: true,
      message: "get request successful",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request failed",
      error: error.message,
    });
  }
};

const updateTodo = async (req: Request, res: Response) => {
  try {
    const { title } = req.body;
    const result = await todoServices.updateTodo(
      title,
      req.params.id as string,
    );
    if (result.rows.length === 0) {
      res.status(404).json({
        sucess: false,
        message: "No todo found",
        data: {},
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "todos updated successfully..!",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request failed",
      error: error.message,
    });
  }
};

const deleteTodo = async (req: Request, res: Response) => {
  try {
    const result = await todoServices.deleteTodo(req.params.id as string);
    if (result.rowCount === 0) {
      res.status(404).json({
        sucess: false,
        message: "No todo found",
        data: {},
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "todos deleted successfully..!",
        data: result.rows,
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request failed",
      error: error.message,
    });
  }
};

export const todoControllers = {
  getTodos,
  postTodos,
  getSingleTodo,
  updateTodo,
  deleteTodo,
};
