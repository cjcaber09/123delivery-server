import { usersController } from '../controller';
import express from 'express';
import validation from '../middleware/validation';
const router = express.Router();

router.post("/register", validation.validateUserRegistration, usersController.registerUser);
router.post("/login", validation.validateUserLogin, usersController.loginUser);
export default router;