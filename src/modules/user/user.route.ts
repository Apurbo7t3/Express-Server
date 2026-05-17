import express from "express";
import { userControllers } from "./user.controller";
import auth from "../../middleware/auth";
const router = express.Router();

router.get("/", auth("admin"), userControllers.getUser);

router.post("/", userControllers.createUser);

router.get("/:id", userControllers.getSingleUser);

router.put("/:id", userControllers.updateUser);

router.delete("/:id", userControllers.deleteUser);

export const userRoute = router;
