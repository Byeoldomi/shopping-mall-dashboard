import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GetCustomerDetailUseCase } from '@/application/use-cases/customer/GetCustomerDetailUseCase';
import { ICustomerRepository } from '@/domain/repositories/ICustomerRepository';
import { IOrderRepository } from '@/domain/repositories/IOrderRepository';
import { Customer } from '@/domain/entities/Customer';
import { Order } from '@/domain/entities/Order';

describe('GetCustomerDetailUseCase', () => {
    let useCase: GetCustomerDetailUseCase;
    let mockCustomerRepository: ICustomerRepository;
    let mockOrderRepository: IOrderRepository;

    const mockCustomer: Customer = {
        id: 'cust-1',
        name: '김철수',
        email: 'chulsoo@example.com',
        phone: '010-1234-5678',
        orderCount: 15,
        totalSpent: 4500000,
        createdAt: '2023-01-01',
        isVip: true,
        preferredCategories: [
            { name: '전자기기', percentage: 80 },
            { name: '의류', percentage: 15 },
            { name: '기타', percentage: 5 }
        ]
    };

    const mockOrders: Order[] = [
        {
            id: 'ord-1',
            orderNumber: 'ORD-001',
            customerName: '김철수',
            productName: '맥북 프로 외 1건',
            amount: 2500000,
            status: 'delivered',
            createdAt: '2024-02-01'
        }
    ];

    beforeEach(() => {
        mockCustomerRepository = {
            findAll: vi.fn(),
            getStats: vi.fn(),
            findById: vi.fn()
        };
        mockOrderRepository = {
            findAll: vi.fn(),
            findById: vi.fn(),
            getOrdersByCustomerId: vi.fn(),
            countByStatus: vi.fn(),
            updateStatus: vi.fn(),
            registerTracking: vi.fn()
        };
        useCase = new GetCustomerDetailUseCase(mockCustomerRepository, mockOrderRepository);
    });

    it('should return customer details and order history when customer exists', async () => {
        vi.mocked(mockCustomerRepository.findById).mockResolvedValue(mockCustomer);
        vi.mocked(mockOrderRepository.getOrdersByCustomerId).mockResolvedValue(mockOrders);

        const result = await useCase.execute('cust-1');

        expect(result).toEqual({
            customer: mockCustomer,
            orders: mockOrders
        });
        expect(mockCustomerRepository.findById).toHaveBeenCalledWith('cust-1');
        expect(mockOrderRepository.getOrdersByCustomerId).toHaveBeenCalledWith('cust-1');
    });

    it('should throw error when customer is not found', async () => {
        vi.mocked(mockCustomerRepository.findById).mockResolvedValue(null);

        await expect(useCase.execute('non-existent')).rejects.toThrow('고객을 찾을 수 없습니다.');
    });
});
