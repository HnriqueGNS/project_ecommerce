import { UserRole } from '../enums/user-role.enum';

export interface ICreateProductRequestDTO {
    name: string;
    description: string;
    price: number;
    stock: number;
    active?: boolean;
    categoryId: string;
}

export interface ICreateProductResponseDTO {
    name: string;
    description: string;
    price: number;
    stock: number;
    active: boolean;
    categoryId: string;
    createdAt: Date;
}

export interface IUpdatedProductRequestDTO {
    productId: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    active?: boolean;
    categoryId: string;
}

export interface IUpdatedProductResponseDTO {
    productId: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    active: boolean;
    categoryId: string;
}

export interface IDeleteProductRequestDTO {
    productId: string;
    userId: string;
    userRole: UserRole;
    mode: 'soft' | 'hard';
}

export interface IDeleteProductResponseDTO{
    success: boolean;
    mode: 'soft' | 'hard';
    productId: string;
    active?: boolean;
    message: string;
}
