import { describe, it, expect, vi } from 'vitest';
import { GetSalesAnalysisUseCase } from './GetSalesAnalysisUseCase';
import { ISalesRepository } from '../../../domain/repositories/ISalesRepository';
import { SalesAnalysis } from '../../../domain/entities/SalesAnalysis';

describe('GetSalesAnalysisUseCase', () => {
    const mockSalesAnalysis: SalesAnalysis = {
        period: 'week',
        kpis: {
            totalSales: { label: '총 매출', value: 125000000, changeValue: 15000000, changePercentage: 12.5, trend: 'up', format: 'currency' },
            orderCount: { label: '주문 수', value: 1250, changeValue: 150, changePercentage: 11.2, trend: 'up', format: 'number' },
            averageOrderValue: { label: '객단가', value: 100000, changeValue: 5000, changePercentage: 5.0, trend: 'up', format: 'currency' },
            conversionRate: { label: '전환율', value: 3.5, changeValue: 0.5, changePercentage: 14.3, trend: 'up', format: 'percentage' },
        },
        dailyTrend: [
            { date: '2026-02-01', amount: 1200000 },
            { date: '2026-02-02', amount: 1500000 },
        ],
        bestSellers: [
            { id: '1', name: 'MacBook Pro 16"', rank: 1, salesCount: 45 },
        ],
        regionalDistribution: [
            { region: '서울', percentage: 45 },
        ],
        aiInsights: ['전월 대비 매출이 상승했습니다.'],
    };

    const mockRepository: ISalesRepository = {
        getSalesAnalysis: vi.fn().mockResolvedValue(mockSalesAnalysis),
    };

    it('주어진 기간에 대한 매출 분석 데이터를 반환해야 한다', async () => {
        const useCase = new GetSalesAnalysisUseCase(mockRepository);
        const result = await useCase.execute('week');

        expect(result).toEqual(mockSalesAnalysis);
        expect(mockRepository.getSalesAnalysis).toHaveBeenCalledWith('week');
    });

    it('리포지토리에서 에러 발생 시 예외를 던져야 한다', async () => {
        const errorRepository: ISalesRepository = {
            getSalesAnalysis: vi.fn().mockRejectedValue(new Error('Repository Error')),
        };
        const useCase = new GetSalesAnalysisUseCase(errorRepository);

        await expect(useCase.execute('week')).rejects.toThrow('Repository Error');
    });
});
