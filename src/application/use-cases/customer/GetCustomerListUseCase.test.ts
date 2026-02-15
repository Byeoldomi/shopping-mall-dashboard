import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetCustomerListUseCase } from '@/application/use-cases/customer/GetCustomerListUseCase';
import { ICustomerRepository } from '@/domain/repositories/ICustomerRepository';
import { Customer } from '@/domain/entities/Customer';

describe('GetCustomerListUseCase', () => {
    let useCase: GetCustomerListUseCase;
    let mockRepository: ICustomerRepository;

    const mockCustomers: Customer[] = [
        {
            id: '1',
            name: '김철수',
            email: 'chulsoo@example.com',
            orderCount: 5,
            totalSpent: 500000,
            createdAt: '2026-01-01T00:00:00Z',
            isVip: true
        },
        {
            id: '2',
            name: '이영희',
            email: 'younghee@example.com',
            orderCount: 2,
            totalSpent: 150000,
            createdAt: '2026-02-01T00:00:00Z',
            isVip: false
        }
    ];

    beforeEach(() => {
        mockRepository = {
            findAll: vi.fn().mockResolvedValue({
                customers: mockCustomers,
                totalCount: 2
            }),
            findById: vi.fn(),
            getStats: vi.fn()
        };
        useCase = new GetCustomerListUseCase(mockRepository);
    });

    it('검색어와 정렬 옵션을 리포지토리에 전달하여 고객 목록을 조회해야 한다', async () => {
        const options = { search: '철수', sortBy: 'totalSpent' as const, page: 1, pageSize: 6 };
        const result = await useCase.execute(options);

        expect(result.customers).toEqual(mockCustomers);
        expect(result.totalCount).toBe(2);
        expect(mockRepository.findAll).toHaveBeenCalledWith(options);
    });

    it('기본 옵션이 올바르게 전달되어야 한다', async () => {
        await useCase.execute();

        expect(mockRepository.findAll).toHaveBeenCalledWith({
            search: undefined,
            sortBy: 'createdAt',
            page: 1,
            pageSize: 6
        });
    });
});
