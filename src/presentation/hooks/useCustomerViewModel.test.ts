import { renderHook, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useCustomerViewModel } from '@/presentation/hooks/useCustomerViewModel';
import { GetCustomerListUseCase } from '@/application/use-cases/customer/GetCustomerListUseCase';
import { GetCustomerStatsUseCase } from '@/application/use-cases/customer/GetCustomerStatsUseCase';
import { Customer, CustomerStats } from '@/domain/entities/Customer';

describe('useCustomerViewModel', () => {
    const mockCustomers: Customer[] = [
        {
            id: '1',
            name: '김철수',
            email: 'chulsoo@example.com',
            orderCount: 5,
            totalSpent: 500000,
            createdAt: '2026-01-01T00:00:00Z',
            isVip: true
        }
    ];

    const mockStats: CustomerStats = {
        totalCustomers: 1234,
        newCustomersThisMonth: 56,
        vipCount: 23
    };

    const mockGetListUseCase = {
        execute: vi.fn().mockResolvedValue({
            customers: mockCustomers,
            totalCount: 1
        })
    } as unknown as GetCustomerListUseCase;

    const mockGetStatsUseCase = {
        execute: vi.fn().mockResolvedValue(mockStats)
    } as unknown as GetCustomerStatsUseCase;

    it('성공적으로 고객 목록과 통계를 로드해야 한다', async () => {
        const { result } = renderHook(() => useCustomerViewModel(mockGetListUseCase, mockGetStatsUseCase));

        expect(result.current.isLoading).toBe(true);

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        expect(result.current.customers).toEqual(mockCustomers);
        expect(result.current.stats).toEqual(mockStats);
        expect(result.current.totalCount).toBe(1);
    });

    it('검색 시 필터가 업데이트되고 다시 로드해야 한다', async () => {
        const { result } = renderHook(() => useCustomerViewModel(mockGetListUseCase, mockGetStatsUseCase));

        await waitFor(() => expect(result.current.isLoading).toBe(false));

        await act(async () => {
            result.current.setSearch('영희');
        });

        expect(result.current.search).toBe('영희');
        expect(mockGetListUseCase.execute).toHaveBeenCalledWith(expect.objectContaining({ search: '영희' }));
    });

    it('정렬 기준 변경 시 다시 로드해야 한다', async () => {
        const { result } = renderHook(() => useCustomerViewModel(mockGetListUseCase, mockGetStatsUseCase));

        await waitFor(() => expect(result.current.isLoading).toBe(false));

        await act(async () => {
            result.current.setSortBy('totalSpent');
        });

        expect(result.current.sortBy).toBe('totalSpent');
        expect(mockGetListUseCase.execute).toHaveBeenCalledWith(expect.objectContaining({ sortBy: 'totalSpent' }));
    });
});
