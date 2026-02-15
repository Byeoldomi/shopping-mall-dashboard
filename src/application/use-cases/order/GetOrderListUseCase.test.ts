import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetOrderListUseCase } from '@/application/use-cases/order/GetOrderListUseCase';
import { IOrderRepository } from '@/domain/repositories/IOrderRepository';
import { Order } from '@/domain/entities/Order';

describe('GetOrderListUseCase', () => {
    let useCase: GetOrderListUseCase;
    let mockOrderRepository: IOrderRepository;

    const mockOrders: Order[] = [
        { id: '1', orderNumber: 'ORD-001', customerName: '홍길동', productName: '상품A', amount: 10000, status: 'pending', createdAt: '2024-02-14T10:00:00Z' },
        { id: '2', orderNumber: 'ORD-002', customerName: '김철수', productName: '상품B', amount: 20000, status: 'paid', createdAt: '2024-02-14T11:00:00Z' },
    ];

    const mockCounts = {
        all: 2,
        pending: 1,
        paid: 1,
        shipping: 0,
        delivered: 0,
    };

    beforeEach(() => {
        mockOrderRepository = {
            findAll: vi.fn().mockResolvedValue(mockOrders),
            findById: vi.fn(),
            getOrdersByCustomerId: vi.fn(),
            countByStatus: vi.fn().mockResolvedValue(mockCounts),
            updateStatus: vi.fn(),
            registerTracking: vi.fn(),
        } as IOrderRepository;
        useCase = new GetOrderListUseCase(mockOrderRepository);
    });

    it('주문 목록과 상태별 카운트를 반환해야 한다', async () => {
        const filters = { status: 'all' as const };
        const result = await useCase.execute(filters);

        expect(result.orders).toHaveLength(2);
        expect(result.counts.all).toBe(2);
        expect(result.counts.pending).toBe(1);
        expect(mockOrderRepository.findAll).toHaveBeenCalledWith(filters);
        expect(mockOrderRepository.countByStatus).toHaveBeenCalled();
    });

    it('오늘 처리해야 할 주문(결제완료) 건수를 계산해야 한다', async () => {
        const result = await useCase.execute({ status: 'all' });
        // 이 예시에서는 paid 상태를 오늘 처리해야 할 주문으로 가정
        expect(result.totalTodayCount).toBe(1);
    });
});
