import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useDashboardViewModel } from './useDashboardViewModel';
import { GetDashboardSummaryUseCase } from '../../application/use-cases/dashboard/GetDashboardSummaryUseCase';
import { DashboardSummary } from '../../domain/entities/DashboardStats';
import { Order } from '../../domain/entities/Order';

describe('useDashboardViewModel', () => {
    const mockSummary: DashboardSummary = {
        stats: {
            todayRevenue: { amount: 1500000, changePercent: 12.5 },
            newOrders: { count: 45, change: 8 },
            newCustomers: { count: 12, change: 2 },
            lowStockItems: { count: 3 }
        },
        weeklyRevenue: [],
        categoryDistribution: []
    };

    const mockOrders: Order[] = [
        {
            id: '1',
            orderNumber: 'ORD-001',
            customerName: '홍길동',
            productName: '상품',
            amount: 10000,
            status: 'preparing',
            createdAt: '2026-02-13T14:30:00Z'
        }
    ];

    const mockUseCase = {
        execute: vi.fn().mockResolvedValue({
            summary: mockSummary,
            recentOrders: mockOrders
        })
    } as unknown as GetDashboardSummaryUseCase;

    it('대시보드 데이터를 성공적으로 로드해야 한다', async () => {
        const { result } = renderHook(() => useDashboardViewModel(mockUseCase));

        expect(result.current.isLoading).toBe(true);

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        expect(result.current.summary).toEqual(mockSummary);
        expect(result.current.recentOrders).toEqual(mockOrders);
        expect(result.current.error).toBeNull();
    });

    it('데이터 로드 실패 시 에러 상태를 설정해야 한다', async () => {
        const failingUseCase = {
            execute: vi.fn().mockRejectedValue(new Error('데이터 로드 실패'))
        } as unknown as GetDashboardSummaryUseCase;

        const { result } = renderHook(() => useDashboardViewModel(failingUseCase));

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        expect(result.current.error).toBe('데이터 로드 실패');
        expect(result.current.summary).toBeNull();
        expect(result.current.recentOrders).toEqual([]);
    });
});
