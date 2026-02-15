import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useOrderListViewModel } from '@/presentation/hooks/useOrderListViewModel';
import { GetOrderListUseCase } from '@/application/use-cases/order/GetOrderListUseCase';

describe('useOrderListViewModel', () => {
    let mockUseCase: GetOrderListUseCase;

    const mockResponse = {
        orders: [
            { id: '1', orderNumber: 'ORD-001', customerName: '홍길동', productName: '상품A', amount: 10000, status: 'pending' as const, createdAt: '2024-02-14' }
        ],
        counts: { all: 1, pending: 1, paid: 0, shipping: 0, delivered: 0 },
        totalTodayCount: 0
    };

    beforeEach(() => {
        mockUseCase = {
            execute: vi.fn().mockResolvedValue(mockResponse)
        } as any;
    });

    it('초기 데이터를 로드해야 한다', async () => {
        const { result } = renderHook(() => useOrderListViewModel(mockUseCase));

        // 로딩 완료 대기
        await act(async () => {
            await new Promise(resolve => setTimeout(resolve, 0));
        });

        expect(result.current.orders).toHaveLength(1);
        expect(result.current.isLoading).toBe(false);
    });

    it('탭 변경 시 주문 목록을 다시 불러와야 한다', async () => {
        const { result } = renderHook(() => useOrderListViewModel(mockUseCase));

        await act(async () => {
            await result.current.handleStatusChange('paid');
        });

        expect(mockUseCase.execute).toHaveBeenCalledWith(expect.objectContaining({ status: 'paid' }));
    });

    it('검색어 입력 시 필터링이 적용되어야 한다', async () => {
        const { result } = renderHook(() => useOrderListViewModel(mockUseCase));

        await act(async () => {
            result.current.handleSearch('ORD-001');
        });

        // 디바운스 등을 고려할 수도 있으나 여기서는 기능 위주
        expect(result.current.search).toBe('ORD-001');
    });
});
