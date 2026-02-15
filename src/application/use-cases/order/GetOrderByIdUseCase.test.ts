import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetOrderByIdUseCase } from '@/application/use-cases/order/GetOrderByIdUseCase';
import { IOrderRepository } from '@/domain/repositories/IOrderRepository';
import { Order } from '@/domain/entities/Order';

describe('GetOrderByIdUseCase', () => {
    let useCase: GetOrderByIdUseCase;
    let mockOrderRepository: IOrderRepository;

    const mockOrder: Order = {
        id: '1',
        orderNumber: 'ORD-001',
        customerName: '홍길동',
        productName: '상품A',
        amount: 10000,
        status: 'pending',
        createdAt: '2024-02-14T10:00:00Z',
        items: [
            { id: 'item1', productId: 'p1', productName: '상품A', productImage: '/img.png', unitPrice: 10000, quantity: 1, subtotal: 10000 }
        ],
        customer: { name: '홍길동', contact: '010-1234-5678', email: 'test@test.com' },
        shipping: { receiverName: '홍길동', receiverContact: '010-1234-5678', address: '서울시 강남구' }
    };

    beforeEach(() => {
        mockOrderRepository = {
            findAll: vi.fn(),
            findById: vi.fn(),
            getOrdersByCustomerId: vi.fn(),
            countByStatus: vi.fn(),
            updateStatus: vi.fn(),
            registerTracking: vi.fn(),
        } as unknown as IOrderRepository;
        useCase = new GetOrderByIdUseCase(mockOrderRepository);
    });

    it('주문 ID로 주문 상세 정보를 반환해야 한다', async () => {
        vi.mocked(mockOrderRepository.findById).mockResolvedValue(mockOrder);

        const result = await useCase.execute('1');

        expect(result).toEqual(mockOrder);
        expect(mockOrderRepository.findById).toHaveBeenCalledWith('1');
    });

    it('주문이 존재하지 않으면 null을 반환해야 한다', async () => {
        vi.mocked(mockOrderRepository.findById).mockResolvedValue(null);

        const result = await useCase.execute('invalid-id');

        expect(result).toBeNull();
    });
});
