import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetDashboardSummaryUseCase } from './GetDashboardSummaryUseCase';
import { IDashboardRepository } from '../../../domain/repositories/IDashboardRepository';
import { DashboardSummary } from '../../../domain/entities/DashboardStats';
import { Order } from '../../../domain/entities/Order';

describe('GetDashboardSummaryUseCase', () => {
    let useCase: GetDashboardSummaryUseCase;
    let mockRepository: IDashboardRepository;

    const mockSummary: DashboardSummary = {
        stats: {
            todayRevenue: { amount: 1500000, changePercent: 12.5 },
            newOrders: { count: 45, change: 8 },
            newCustomers: { count: 12, change: 2 },
            lowStockItems: { count: 3 }
        },
        weeklyRevenue: [
            { name: '월', revenue: 1200000 },
            { name: '화', revenue: 1500000 }
        ],
        categoryDistribution: [
            { name: '의류', value: 40 },
            { name: '전자기기', value: 30 }
        ]
    };

    const mockOrders: Order[] = [
        {
            id: '1',
            orderNumber: 'ORD-001',
            customerName: '홍길동',
            productName: '프리미엄 후드티',
            amount: 59000,
            status: 'preparing',
            createdAt: '2026-02-13T14:30:00Z'
        }
    ];

    beforeEach(() => {
        mockRepository = {
            getSummary: vi.fn().mockResolvedValue(mockSummary),
            getRecentOrders: vi.fn().mockResolvedValue(mockOrders)
        };
        useCase = new GetDashboardSummaryUseCase(mockRepository);
    });

    it('대시보드 요약 정보와 최근 주문 목록을 통합하여 반환해야 한다', async () => {
        const result = await useCase.execute();

        expect(result.summary).toEqual(mockSummary);
        expect(result.recentOrders).toEqual(mockOrders);
        expect(mockRepository.getSummary).toHaveBeenCalledTimes(1);
        expect(mockRepository.getRecentOrders).toHaveBeenCalledWith(5);
    });
});
