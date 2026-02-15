import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CreateProductUseCase } from '@/application/use-cases/product/CreateProductUseCase';
import { IProductRepository } from '@/domain/repositories/IProductRepository';
import { Product } from '@/domain/entities/Product';

describe('CreateProductUseCase', () => {
    let createProductUseCase: CreateProductUseCase;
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
        createProductUseCase = new CreateProductUseCase(mockProductRepository);
    });

    it('should create a product and return it', async () => {
        const productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'> = {
            name: '테스트 상품',
            description: '테스트 설명',
            category: 'electronics',
            price: 10000,
            stock: 100,
            status: 'normal',
            images: ['image1.jpg'],
        };

        const createdProduct: Product = {
            id: '1',
            ...productData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        (mockProductRepository.save as any).mockResolvedValue(createdProduct);

        const result = await createProductUseCase.execute(productData);

        expect(mockProductRepository.save).toHaveBeenCalledWith(productData);
        expect(result).toEqual(createdProduct);
    });
});
