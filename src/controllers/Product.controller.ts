import { Request, Response } from 'express';
import ProductService from '../services/Product.service';
import { AuthenticatedRequest } from '../middlewares/Auth.middlewares';
import { ICreateProductRequestDTO, IUpdatedProductRequestDTO ,IDeleteProductRequestDTO } from '../dtos/Product.dto';
import AppError from '../errors/AppError';

export default class ProductController {
    public static async createProduct(req: Request<{}, {}, ICreateProductRequestDTO>, res: Response){
        try{
            const create = await ProductService.createProduct(req.body);
            res.status(200).json(create);
            return;
        }catch(err: unknown){
            if(err instanceof AppError){
                res.status(err.statusCode).json({ error: err.message});
                return;
            }
            res.status(500).json({ error: 'Erro interno do servidor' });
            return;
        }
    }
    public static async updatedProduct(req: Request<{}, {}, IUpdatedProductRequestDTO>, res: Response){
        try{
            const updated = await ProductService.updateProduct(req.body);
            res.status(200).json(updated);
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
    public static async deleteProduct(req: AuthenticatedRequest, res: Response){
        try{
            const deleteProduct = await ProductService.deleteProduct(req.body);
            res.status(201).json(deleteProduct);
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