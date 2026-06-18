import { Request, Response } from 'express';
import LoginService from "../services/Login.service";
import AppError from '../errors/AppError';
import { AuthenticatedRequest } from '../middlewares/Auth.middlewares';
import { ILoginRequestDTO, IRegisterRequestDTO, IUpdatedPasswordRequestDTO } from '../dtos/auth.dto';

export default class LoginController {
    public static async login(req: Request<{}, {}, ILoginRequestDTO>, res: Response){
        try{
            const login = await LoginService.login(req.body);
            res.status(200).json(login);
            return;

        }catch(err: unknown){
            if(err instanceof AppError){
                res.status(err.statusCode).json({ error: err.message });
                return;
            }
            res.status(500).json({ error: 'Erro interno do servidor' });
            return;
        }
    }
    public static async register(req: Request<{}, {}, IRegisterRequestDTO>, res: Response){
        try{
            const register = await LoginService.register(req.body);
            res.status(201).json(register);
            return;

        }catch(err: unknown){
            if(err instanceof AppError){
                res.status(err.statusCode).json({ error: err.message });
                return;
            }
            res.status(500).json({ error: 'Erro interno do servidor' });
            return;
        }
    }
    public static async updatedPassword(req: AuthenticatedRequest, res: Response){
        try{
            const { currentPassword, newPassword } = req.body as Omit<IUpdatedPasswordRequestDTO, 'userId'>;
            
            if (!req.user) throw new AppError("Não autenticado.", 401);
            const userId = req.user.userId;
            
            const updatedPassword = await LoginService.updatedPassword({ userId, currentPassword, newPassword });
            res.status(200).json(updatedPassword);
            return;
            
        }catch(err: unknown){
            if(err instanceof AppError){
                res.status(err.statusCode).json({ error: err.message });
                return;
            }
            res.status(500).json({ error: 'Erro interno do servidor' });
            return;
        }
    }
}
