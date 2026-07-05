import Logger from '../config/Logger';
import Product from '../model/Product';
import AppError from '../errors/AppError';
import CartItem from '../model/CartItem';
import OrderItem from '../model/OrderItem';
import { UserRole } from '../enums/user-role.enum';
import { ICreateProductRequestDTO, ICreateProductResponseDTO, IUpdatedProductRequestDTO, IUpdatedProductResponseDTO } from '../dtos/Product.dto';
import { IDeleteProductRequestDTO, IDeleteProductResponseDTO } from '../dtos/Product.dto';

export default class ProductService {

    private static ValidateCreateProduct(data: ICreateProductRequestDTO): void{
         const {name, description, price, stock, active, categoryId} = data;
         if(!name || !description || price === undefined || stock === undefined || !categoryId){
            throw new AppError('Todos os campos obrigatórios devem ser preenchidos!', 400);
         }
        if(price < 0.01){
            throw new AppError('O preço deve ser um valor positivo!', 400);
        }
        if(stock < 0){
            throw new AppError('O estoque deve ser um valor positivo!', 400);
        }
    }
    private static ValidateUpdateProduct(data: IUpdatedProductRequestDTO): void{
        const { productId, name, description, price, stock, active, categoryId } = data;

        if(!productId || !name || !description || price === undefined || stock === undefined || !categoryId){
            throw new AppError(`Todos os campos obrigatórios devem ser preenchidos!`, 400);
        }
        if(price < 0.01){
            throw new AppError(`O preço deve ser um valor positivo ou maior que zero!`, 400);
        }
        if(stock <0){
            throw new AppError(`O estoque deve ser um valor positivo ou maior que zero!`, 400);
        }
    }
    private static async ValidateDeleteProduct(data: IDeleteProductRequestDTO){
        try{
            const { productId, userId, userRole, mode } = data;

            if(!productId || !userId || !userRole || !mode){
                throw new AppError(`Todos os campos são obrigatórios para exclusão!`, 400);
            };

            if(mode !== 'soft' && mode !== 'hard'){
                throw new AppError(`Modo de deleção inválidos!`, 403);
            };
            if(userRole !== UserRole.ADMIN){
                throw new AppError(`Apenas Administradores podem excluir um produto!`, 400);
            };

            const product = await Product.findById(productId);
            
            if(!product){
                throw new AppError(`produto não encontrado!`, 400);
            }

            return product;
        }catch(err: unknown){
            if(err instanceof Error){
                Logger.error(`Erro ao deletar produto: {err.message}`);
                throw err;
            }
            throw new AppError(`Erro interno no servidor!`, 400)
        }
    }

    public static async createProduct(data: ICreateProductRequestDTO): Promise<ICreateProductResponseDTO> {
        try{
            this.ValidateCreateProduct(data);
            const {name, description, price, stock, active, categoryId} = data;
            
                const newProduct = new Product({
                    name,
                    description,
                    price,
                    stock,
                    active: active !== undefined ? active: true,
                    categoryId
                });

                const saveProduct = await newProduct.save();

                Logger.info(`Produto ${name} criado com sucesso!`);

                return {
                    name: saveProduct.name,
                    description: saveProduct.description,
                    price: saveProduct.price,
                    stock: saveProduct.stock,
                    active: saveProduct.active,
                    categoryId: saveProduct.categoryId.toString(),
                    createdAt: saveProduct.createdAt
                };
        }catch(err: unknown){
            if(err instanceof Error){
                Logger.error(`Erro ao criar produto: ${err.message}`);
                throw err;
            }
            throw new AppError('Erro interno do servidor', 500);
        }
    }
    public static async updateProduct(data: IUpdatedProductRequestDTO): Promise<IUpdatedProductResponseDTO>{
         try{
            const { productId, name, description, price, stock, active, categoryId } = data;

            this.ValidateUpdateProduct(data);

            const updatedProduct = await Product.findByIdAndUpdate(
                productId,
                {
                    name,
                    description,
                    price,
                    stock,
                    active: active !== undefined ? active : true,
                    categoryId,
                },
                {
                    new: true,
                    runValidators: true
                }
            );

            if(!updatedProduct){
                throw new AppError('Produto não encontrado!', 404);
            }

            Logger.info(`Produto ${name} atualizado com sucesso!`);

            return{
                productId: updatedProduct._id.toString(),
                name: updatedProduct.name,
                description: updatedProduct.description,
                price: updatedProduct.price,
                stock: updatedProduct.stock,
                active: updatedProduct.active,
                categoryId: updatedProduct.categoryId.toString()
            }

        }catch(err: unknown){
            if(err instanceof Error){
                Logger.error(`Erro ao atualizar produto: ${err.message}`);
                throw err;
            }
            throw new AppError('Erro interno no servidor', 500);
        }
    }
    public static async deleteProduct(data: IDeleteProductRequestDTO): Promise<IDeleteProductResponseDTO>{
        const { mode } = data;
        const product = await this.ValidateDeleteProduct(data);

        try{
            if(mode === 'soft'){
                product.active = false;
                await product.save();

                Logger.info(`Produto ${product.name} desativado com sucesso!`);

                return{
                    success: true,
                    mode,
                    productId: product._id.toString(),
                    active: false,
                    message: 'Produto desativado com sucesso!'
                };
            }

            const hasOrderItems = await OrderItem.exists({ productId: product._id });
            if(hasOrderItems){
                throw new AppError('Produto vinculado a pedidos e não pode ser deletado definitivamente!', 409);
            }

            const hasCartItems = await CartItem.exists({ productId: product._id });
            if(hasCartItems){
                throw new AppError('Produto vinculado a carrinhos e não pode ser deletado definitivamente!', 409);
            }

            await Product.deleteOne({ _id: product._id });

            Logger.info(`Produto ${product.name} deletado permanentemente com sucesso!`);

            return{
                success: true,
                mode,
                productId: product._id.toString(),
                message: 'Produto deletado com sucesso!'
            };

        }catch(err: unknown){
            if(err instanceof Error){
                Logger.error(`Erro ao deletar produto: ${err.message}`);
                throw err;
            }
            throw new AppError('Erro interno do servidor', 500);
        }
    }
}
