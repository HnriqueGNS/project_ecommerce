import { Router } from 'express';
import ProductController from '../controllers/Product.controller';
import { validateLogin, validateRegister, validateUpdatePassword } from '../middlewares/User.middlewares';
import { ValidateRequest } from '../middlewares/Auth.Validation';
import { authenticate } from '../middlewares/Auth.middlewares';
const router = Router();

router.post('/createProduct', validateLogin(), authenticate ,ValidateRequest, ProductController.createProduct);
router.post('/updated', validateLogin(), authenticate, ValidateRequest, ProductController.updatedProduct);
router.patch('/delete/:id', validateLogin(), authenticate, ValidateRequest, ProductController.deleteProduct);

export default router;