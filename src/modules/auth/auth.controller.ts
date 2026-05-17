import { Request, Response } from "express";
import { authServices } from "./auth.service";

const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const result = await authServices.login(email, password);
    if (result) {
      res.status(200).json({
        success: true,
        token: result.token,
        user: result.user,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Enter correct email and password",
      });
    }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const authControllers = {
  login,
};
