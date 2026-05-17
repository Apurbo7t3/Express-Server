import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";
const auth = (...role: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(500).json({
        success: false,
        message: "Authentication failed",
      });
    }

    const decoded = jwt.verify(
      token,
      config.secret_key as string,
    ) as JwtPayload;
    req.user = decoded;
    if (role.length && !role.includes(decoded.role)) {
      return res.status(500).json({
        success: false,
        message: "Authentication failed",
      });
    }
    next();
  };
};

export default auth;
