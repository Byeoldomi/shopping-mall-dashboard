import { describe, it, expect, vi, beforeEach } from 'vitest';
import { UpdateProductUseCase } from '@/application/use-cases/product/UpdateProductUseCase';
import { IProductRepository } from '@/domain/repositories/IProductRepository';
import { Product } from '@/domain/entities/Product';

describe('UpdateProductUseCase', () => {
    let updateProductUseCase: UpdateProductUseCase;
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
        updateProductUseCase = new UpdateProductUseCase(mockProductRepository);
    });

    it('should update a product and return it', async () => {
        const productId = '1';
        const updateData: Partial<Product> = {
            name: '수정된 상품명',
            price: 15000,
        };

        const updatedProduct: Product = {
            id: productId,
            name: '수정된 상품명',
            description: '기존 설명',
            category: 'electronics',
            price: 15000,
            stock: 100,
            status: 'normal',
            images: ['image1.jpg'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        (mockProductRepository.update as any).mockResolvedValue(updatedProduct);

        const result = await updateProductUseCase.execute(productId, updateData);

        expect(mockProductRepository.update).toHaveBeenCalledWith(productId, updateData);
        expect(result).toEqual(updatedProduct);
    });
});
