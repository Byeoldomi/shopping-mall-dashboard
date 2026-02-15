import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetProductUseCase } from '@/application/use-cases/product/GetProductUseCase';
import { IProductRepository } from '@/domain/repositories/IProductRepository';
import { Product } from '@/domain/entities/Product';

describe('GetProductUseCase', () => {
    let getProductUseCase: GetProductUseCase;
    let mockProductRepository: IProductRepository;

    beforeEach(() => {
        mockProductRepository = {
            findAll: vi.fn(),
            findById: vi.fn(),
            save: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
            deleteMany: vi.fn(),
        };
        getProductUseCase = new GetProductUseCase(mockProductRepository);
    });

    it('should return a product by id', async () => {
        const productId = '1';
        const product: Product = {
            id: productId,
            name: '테스트 상품',
            category: 'electronics',
            price: 10000,
            stock: 100,
            status: 'normal',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        (mockProductRepository.findById as any).mockResolvedValue(product);

        const result = await getProductUseCase.execute(productId);

        expect(mockProductRepository.findById).toHaveBeenCalledWith(productId);
        expect(result).toEqual(product);
    });

    it('should return null if product not found', async () => {
        const productId = 'non-existent';
        (mockProductRepository.findById as any).mockResolvedValue(null);

        const result = await getProductUseCase.execute(productId);

        expect(result).toBeNull();
    });
});
