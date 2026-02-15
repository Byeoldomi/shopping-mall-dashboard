import { Product } from '../../../domain/entities/Product';
import { IProductRepository } from '../../../domain/repositories/IProductRepository';

export class CreateProductUseCase {
    constructor(private readonly productRepository: IProductRepository) { }

    async execute(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
        return await this.productRepository.save(productData);
    }
}
