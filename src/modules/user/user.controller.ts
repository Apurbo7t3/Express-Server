import { Request, Response } from "express";
import { userServices } from "./user.service";

const getUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getUser();
    if (result.rows.length === 0) {
      res.status(500).json({
        sucess: false,
        message: "No user found",
        data: [],
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "users found..!",
        data: result.rows,
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request unsucessful",
      error: error.message,
    });
  }
};

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.createUser(req.body);
    res.status(201).json({
      sucess: true,
      message: "post request sucessful",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "post request unsucessful",
      error: error.message,
    });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getSingleUser(req.params.id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        sucess: false,
        message: "No user found",
        data: {},
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "users found..!",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request unsucessful",
      error: error.message,
    });
  }
};

const updateUser = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const result = await userServices.updateUser(name, req.params.id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        sucess: false,
        message: "No user found",
        data: {},
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "users updated successfully..!",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "Update unsucessful",
      error: error.message,
    });
  }
};

const deleteUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.deleteUser(req.params.id as string);
    if (result.rowCount === 0) {
      res.status(404).json({
        sucess: false,
        message: "No user found",
        data: {},
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "users deleted..!",
        data: result.rows,
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "Delete request unsucessful",
      error: error.message,
    });
  }
};

export const userControllers = {
  getUser,
  createUser,
  getSingleUser,
  updateUser,
  deleteUser,
};
