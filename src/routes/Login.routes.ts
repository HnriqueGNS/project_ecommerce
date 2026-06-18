import { Router } from 'express';
import LoginController from '../controllers/Login.controller';
import { validateLogin, validateRegister, validateUpdatePassword } from '../middlewares/User.middlewares';
import { ValidateRequest } from '../middlewares/Auth.Validation';
import { authenticate } from '../middlewares/Auth.middlewares';
const router = Router();


router.post('/login', validateLogin(), ValidateRequest, LoginController.login);
router.post('/register', validateRegister(), ValidateRequest, LoginController.register);
router.patch('/update/password', authenticate, validateUpdatePassword(), ValidateRequest, LoginController.updatedPassword);

export default router;
