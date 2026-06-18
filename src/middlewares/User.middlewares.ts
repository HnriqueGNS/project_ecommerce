import { body } from 'express-validator';

export const validateRegister = () =>{
    return [
        body('username').notEmpty().withMessage('O nome de usuário é obrigatório'),
        body('email')
            .notEmpty().withMessage('O e-mail é obrigatório')
            .bail()
            .isEmail().withMessage('E-mail inválido'),
        body('password')
            .notEmpty().withMessage('A senha é obrigatória')
            .bail()
            .isLength({ min: 6 }).withMessage('A senha deve conter no mínimo 6 caracteres'),
    ]
}

export const validateLogin = () =>{
    return [
        body('email')
            .notEmpty().withMessage('O e-mail é obrigatório')
            .bail()
            .isEmail().withMessage('E-mail inválido'),
        body('password').notEmpty().withMessage('A senha é obrigatória'),
    ]
}

export const validateUpdatePassword = () =>{
    return [
        body('currentPassword').notEmpty().withMessage('A senha atual é obrigatória'),
        body('newPassword')
            .notEmpty().withMessage('A nova senha é obrigatória')
            .bail()
            .isLength({ min: 6 }).withMessage('A nova senha deve conter no mínimo 6 caracteres'),
    ]
}
