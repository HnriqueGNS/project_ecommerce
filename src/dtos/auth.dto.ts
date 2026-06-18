import { UserRole } from "../enums/user-role.enum";

export interface ILoginRequestDTO {
    email: string;
    password: string;
}

export interface ILoginResponseDTO {
    token: string;
    user: {
        email: string;
        role: UserRole;
    }
}

export interface IRegisterRequestDTO {
    username: string;
    email: string;
    password: string;
}

export interface IRegisterResponseDTO {
    user: {
        username: string;
        email: string;
        role: UserRole;
    }
}

export interface IUpdatedPasswordRequestDTO {
    userId: string;
    currentPassword: string;
    newPassword: string;
}

export interface IUpdatedPasswordResponseDTO {
    user: {
        email: string;
    }
}
