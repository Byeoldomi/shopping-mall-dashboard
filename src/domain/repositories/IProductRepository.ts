import { Product, Category, ProductStatus } from '../entities/Product';

export interface GetProductsParams {
    search?: string;
    category?: Category;
    status?: ProductStatus | 'all';
    page?: number;
    limit?: number;
}

export interface ProductListResult {
    items: Product[];
    total: number;
}

export interface IProductRepository {
    findAll(params: GetProductsParams): Promise<ProductListResult>;
    findById(id: string): Promise<Product | null>;
    save(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product>;
    update(id: string, product: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Product>;
    delete(id: string): Promise<void>;
    deleteMany(ids: string[]): Promise<void>;
}
