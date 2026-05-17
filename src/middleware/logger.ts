import { NextFunction, Request, Response } from "express";
import fs from "fs";

const logger = (req: Request, res: Response, next: NextFunction) => {
  const data = `[${new Date().toISOString()}] -> ${req.method} -> ${req.url}\n`;
  // fs.appendFileSync("log.txt", data);
  console.log(data);
  next();
};

export default logger;
