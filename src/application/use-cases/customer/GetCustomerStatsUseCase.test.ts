import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetCustomerStatsUseCase } from '@/application/use-cases/customer/GetCustomerStatsUseCase';
import { ICustomerRepository } from '@/domain/repositories/ICustomerRepository';
import { CustomerStats } from '@/domain/entities/Customer';

describe('GetCustomerStatsUseCase', () => {
    let useCase: GetCustomerStatsUseCase;
    let mockRepository: ICustomerRepository;

    const mockStats: CustomerStats = {
        totalCustomers: 1234,
        newCustomersThisMonth: 56,
        vipCount: 23
    };

    beforeEach(() => {
        mockRepository = {
            findAll: vi.fn(),
            findById: vi.fn(),
            getStats: vi.fn().mockResolvedValue(mockStats)
        };
        useCase = new GetCustomerStatsUseCase(mockRepository);
    });

    it('리포지토리로부터 고객 통계 정보를 조회하여 반환해야 한다', async () => {
        const result = await useCase.execute();

        expect(result).toEqual(mockStats);
        expect(mockRepository.getStats).toHaveBeenCalledTimes(1);
    });
});
