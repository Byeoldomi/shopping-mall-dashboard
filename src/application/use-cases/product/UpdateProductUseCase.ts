import { Product } from '../../../domain/entities/Product';
import { IProductRepository } from '../../../domain/repositories/IProductRepository';

export class UpdateProductUseCase {
    constructor(private readonly productRepository: IProductRepository) { }

    async execute(id: string, productData: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Product> {
        return await this.productRepository.update(id, productData);
    }
}
