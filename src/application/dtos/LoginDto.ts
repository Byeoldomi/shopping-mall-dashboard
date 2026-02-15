export interface LoginInputDto {
    email: string;
    password: string;
}

export interface LoginOutputDto {
    success: boolean;
    user?: {
        id: string;
        email: string;
        role: string;
    };
    error?: string;
}
