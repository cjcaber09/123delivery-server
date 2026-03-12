import express from "express"
import { loginController } from "../controller/index";
const router = express.Router();

router.post("/store", loginController.loginStore)


export default router;