import Logger from "../config/Logger";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import User from "../model/User";
import AppError from "../errors/AppError";
import { UserRole } from "../enums/user-role.enum";
import { ILoginRequestDTO, ILoginResponseDTO, IRegisterRequestDTO, IRegisterResponseDTO, IUpdatedPasswordRequestDTO, IUpdatedPasswordResponseDTO } from "../dtos/auth.dto"; 

export default class LoginService {

    private static async ValidateLogin(data: ILoginRequestDTO){
        try{
            const { email, password } = data;

            if(!email || !password){
                throw new AppError(`E-mail e senha são obrigatórios!`, 403);
            }
            
            const NormalizedEmail = email.trim().toLowerCase();
            const jwtSecret = process.env.JWT_SECRET;

            if(!jwtSecret){
                throw new AppError(`Configuração do Secret falhou!`, 403);
            }

            const userLogin = await User.findOne({ email: NormalizedEmail }).select('+password')

            if(!userLogin){
                throw new AppError(`Falha ao realizar logim`, 404);
            }

            const isValidated = await bcrypt.compare(password, userLogin.password)
            if(!isValidated){
                throw new AppError(`E-mail ou senha incorretos!`, 403);
            }
            

        }catch(err: unknown){
            if(err instanceof Error){
                Logger.info(`Erro interno ao validar login: ${err.message}`);
                throw err;
            }
            throw new AppError(`Erro interno no servidor!`, 404);
        }
    }


    public static async login(data: ILoginRequestDTO): Promise<ILoginResponseDTO>{
        const { email, password } = data;

        try{
            if(!email || !password){
                throw new AppError('E-mail e senha são obrigatórios!', 400);
            }

            const normalizedEmail = email.trim().toLowerCase();
            const jwtSecret = process.env.JWT_SECRET;

            if(!jwtSecret){
                throw new AppError('Erro de configuração em JWT_SECRET', 500);
            }

            const userLogin = this.ValidateLogin(data);

            if(!userLogin){
                throw new AppError('E-mail ou senha inválidos!', 401);
            }

            const isPasswordValid = await this.ValidateLogin(data);

            // const token = jwt.sign({
            //     userId: userLogin._id,
            //     email: userLogin.email,
            //     role: userLogin.role,
            // }, jwtSecret, {
            //     expiresIn: '7d'
            // });

            Logger.info(`Usuário ${normalizedEmail} logado com sucesso!`);

            return { token, user: { email: userLogin.email, role: userLogin.role } };

        }catch(err: unknown){
            if(err instanceof Error){
               Logger.error(`Erro ao realizar login: ${err.message}`);
               throw err;
            }
            throw new AppError('Erro interno do servidor', 500);
        }
    }

    public static async register(data: IRegisterRequestDTO): Promise<IRegisterResponseDTO>{
        const { username, email, password } = data;

        try{
            if(!username || !email || !password){
                throw new AppError('Nome de usuário, e-mail e senha são obrigatórios!', 400);
            }

            const normalizedEmail = email.trim().toLowerCase();
            const hashedPassword = await bcrypt.hash(password, 10);

            const newUser = new User({
                username,
                email: normalizedEmail,
                password: hashedPassword,
                role: UserRole.CUSTOMER
            })

            try{
                await newUser.save();
            }catch(err: any){
                if(err?.code === 11000){
                    throw new AppError('E-mail já registrado!', 409);
                }
                throw err;
            }

            Logger.info(`Usuário ${normalizedEmail} registrado com sucesso!`);

            return {
                user: {
                    username: newUser.username,
                    email: newUser.email,
                    role: newUser.role
                }
            };
            
        }catch(err: unknown){
            if(err instanceof Error){
                Logger.error(`Erro ao registrar usuário: ${err.message}`);
                throw err;
            }
            throw new AppError('Erro interno do servidor', 500);
        }
    }
    public static async updatedPassword(data: IUpdatedPasswordRequestDTO): Promise<IUpdatedPasswordResponseDTO>{
        const { userId, currentPassword, newPassword } = data;

        try{
            if(!userId || !currentPassword || !newPassword){
                throw new AppError('Usuário autenticado, senha atual e nova senha são obrigatórios!', 400);
            }

            if(newPassword.length < 6){
                throw new AppError('A nova senha deve conter pelo menos 6 caracteres!', 400);
            }

            const user = await User.findById(userId).select('+password');

            if(!user){
                throw new AppError('Credenciais inválidas', 401);
            }

            const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);

            if(!isCurrentPasswordValid){
                throw new AppError('Credenciais inválidas!', 401);
            }

            const hashedPassword = await bcrypt.hash(newPassword, 10);
            user.password = hashedPassword;
            await user.save();

            Logger.info(`Senha do usuário ${user.email} atualizada com sucesso!`);

            return { user: { email: user.email } };

        }catch(err: unknown){
            if(err instanceof AppError){
                Logger.error(`Erro ao atualizar senha: ${err.message}`);
                throw err;
            }
            throw new AppError('Erro interno do servidor', 500);
        }
    }
}
