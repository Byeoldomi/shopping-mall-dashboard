import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetProductsUseCase } from '@/application/use-cases/product/GetProductsUseCase';
import { IProductRepository } from '@/domain/repositories/IProductRepository';
import { Product } from '@/domain/entities/Product';

describe('GetProductsUseCase', () => {
    let useCase: GetProductsUseCase;
    let mockRepository: IProductRepository;

    const mockProducts: Product[] = [
        {
            id: '1',
            name: '상품 1',
            category: 'electronics',
            price: 10000,
            stock: 100,
            status: 'normal',
            createdAt: '2023-01-01',
            updatedAt: '2023-01-01'
        },
        {
            id: '2',
            name: '상품2',
            category: 'clothing',
            price: 20000,
            stock: 50,
            status: 'low_stock',
            createdAt: '2023-01-02',
            updatedAt: '2023-01-02'
        }
    ];

    beforeEach(() => {
        mockRepository = {
            findAll: vi.fn().mockResolvedValue({ items: mockProducts, total: 2 }),
            findById: vi.fn(),
            save: vi.fn(),
            update: vi.fn(),
            delete: vi.fn(),
            deleteMany: vi.fn(),
        };
        useCase = new GetProductsUseCase(mockRepository);
    });

    it('상품 목록을 성공적으로 가져와야 한다', async () => {
        const result = await useCase.execute({});
        expect(result.items).toHaveLength(2);
        expect(result.items[0].name).toBe('상품 1');
        expect(result.items[0].statusLabel).toBe('정상');
        expect(mockRepository.findAll).toHaveBeenCalledWith({});
    });

    it('검색 필터가 적용되어야 한다', async () => {
        const params = { search: '상품 1' };
        await useCase.execute(params);
        expect(mockRepository.findAll).toHaveBeenCalledWith(params);
    });

    it('카테고리 필터가 적용되어야 한다', async () => {
        const params = { category: 'electronics' as const };
        await useCase.execute(params);
        expect(mockRepository.findAll).toHaveBeenCalledWith(params);
    });
});
