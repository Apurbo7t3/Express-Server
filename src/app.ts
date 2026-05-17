import express, { Request, Response } from "express";
import initDB from "./config/db";
import logger from "./middleware/logger";
import { userRoute } from "./modules/user/user.route";
import { todoRoute } from "./modules/todo/todo.route";
import { authRoutes } from "./modules/auth/auth.routes";

const app = express();

initDB();

app.use(express.json());

// users crud operations
app.get("/", logger, (req: Request, res: Response) => {
  res.send("Hello Apurbo !");
});

app.post("/", logger, (req: Request, res: Response) => {
  console.log(req.body);
  res.status(201).json({
    sucess: true,
    message: "post request sucessful",
  });
});

//  user crud operations
app.use("/user", userRoute);

// todos crud operations
app.use("/todos", todoRoute);

//auth oprations
app.use("/auth", authRoutes);
// unknown route
app.use((req: Request, res: Response) => {
  res.status(404).json({
    sucess: false,
    message: "No such url exists",
    path: req.url,
  });
});

export default app;
