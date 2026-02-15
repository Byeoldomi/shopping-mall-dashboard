import { IProductRepository, GetProductsParams } from '../../../domain/repositories/IProductRepository';
import { ProductDto, mapProductToDto } from '../../dtos/ProductDto';

export interface ProductListResponse {
    items: ProductDto[];
    total: number;
}

export class GetProductsUseCase {
    constructor(private productRepository: IProductRepository) { }

    async execute(params: GetProductsParams): Promise<ProductListResponse> {
        const result = await this.productRepository.findAll(params);

        return {
            items: result.items.map(mapProductToDto),
            total: result.total,
        };
    }
}
