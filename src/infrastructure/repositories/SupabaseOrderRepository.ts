import { IOrderRepository, OrderFilters } from '../../domain/repositories/IOrderRepository';
import { Order, OrderStatus } from '../../domain/entities/Order';

export class SupabaseOrderRepository implements IOrderRepository {
    private mockOrders: Order[] = [
        {
            id: '1', orderNumber: 'ORD-2024-001', customerName: '이강인', productName: 'PSG 홈 유니폼 외 1건', amount: 125000, status: 'pending', createdAt: '2024-02-14T10:30:00Z',
            items: [
                { id: 'i1', productId: 'p1', productName: 'PSG 홈 유니폼', productImage: 'https://placehold.co/100x100?text=PSG+Home', unitPrice: 110000, quantity: 1, subtotal: 110000 },
                { id: 'i2', productId: 'p2', productName: '나이키 엘리트 양말', productImage: 'https://placehold.co/100x100?text=Socks', unitPrice: 15000, quantity: 1, subtotal: 15000 },
            ],
            customer: { name: '이강인', contact: '010-1234-5678', email: 'kangin.lee@example.com' },
            shipping: { receiverName: '이강인', receiverContact: '010-1234-5678', address: '서울특별시 강남구 테헤란로 123' }
        },
        {
            id: '2', orderNumber: 'ORD-2024-002', customerName: '손흥민', productName: '토트넘 트레이닝 탑', amount: 89000, status: 'paid', createdAt: '2024-02-14T11:45:00Z',
            paidAt: '2024-02-14T11:50:00Z',
            items: [
                { id: 'i3', productId: 'p3', productName: '토트넘 트레이닝 탑', productImage: 'https://placehold.co/100x100?text=Spurs+Top', unitPrice: 89000, quantity: 1, subtotal: 89000 },
            ],
            customer: { name: '손흥민', contact: '010-4321-8765', email: 'hm.son@example.com' },
            shipping: { receiverName: '손흥민', receiverContact: '010-4321-8765', address: '서울특별시 송파구 올림픽로 456' }
        },
        { id: '3', orderNumber: 'ORD-2024-003', customerName: '김민재', productName: '바이에른 뮌헨 머플러', amount: 35000, status: 'preparing', createdAt: '2024-02-14T13:20:00Z' },
        { id: '4', orderNumber: 'ORD-2024-004', customerName: '황희찬', productName: '울버햄튼 홈 져지', amount: 110000, status: 'shipping', createdAt: '2024-02-14T14:10:00Z', shipping: { receiverName: '황희찬', receiverContact: '010-1111-2222', address: '울산광역시 남구', courier: 'CJ대한통운', trackingNumber: '12345678' } },
        { id: '5', orderNumber: 'ORD-2024-005', customerName: '조규성', productName: '미트윌란 어웨이 킷', amount: 95000, status: 'paid', createdAt: '2024-02-14T15:00:00Z' },
        { id: '6', orderNumber: 'ORD-2024-006', customerName: '백승호', productName: '버밍엄 시티 트랙수트', amount: 145000, status: 'delivered', createdAt: '2024-02-14T16:30:00Z' },
        { id: '7', orderNumber: 'ORD-2024-007', customerName: '이재성', productName: '마인츠 05 베이스레이어', amount: 48000, status: 'pending', createdAt: '2024-02-14T17:15:00Z' },
        { id: '8', orderNumber: 'ORD-2024-008', customerName: '황인범', productName: '즈베즈다 공식 굿즈 세트', amount: 210000, status: 'delivered', createdAt: '2024-02-14T18:00:00Z' },
    ];

    async findAll(filters: OrderFilters): Promise<Order[]> {
        let filtered = [...this.mockOrders];

        if (filters.status && filters.status !== 'all') {
            filtered = filtered.filter(o => o.status === filters.status);
        }

        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filtered = filtered.filter(o =>
                o.orderNumber.toLowerCase().includes(searchLower) ||
                o.customerName.toLowerCase().includes(searchLower)
            );
        }

        return filtered;
    }

    async findById(id: string): Promise<Order | null> {
        return this.mockOrders.find(o => o.id === id) || null;
    }

    async getOrdersByCustomerId(customerId: string): Promise<Order[]> {
        return this.mockOrders.filter(o => o.customerName === customerId); // Simplified for mock
    }

    async countByStatus(): Promise<Record<OrderStatus | 'all', number>> {
        const counts: Record<OrderStatus | 'all', number> = {
            all: this.mockOrders.length,
            pending: 0,
            paid: 0,
            preparing: 0,
            shipping: 0,
            delivered: 0,
            cancelled: 0,
        };

        this.mockOrders.forEach(o => {
            counts[o.status]++;
        });

        return counts;
    }

    async updateStatus(id: string, status: OrderStatus): Promise<void> {
        const order = this.mockOrders.find(o => o.id === id);
        if (order) {
            order.status = status;
        }
    }

    async registerTracking(id: string, courier: string, trackingNumber: string): Promise<void> {
        const order = this.mockOrders.find(o => o.id === id);
        if (order) {
            if (!order.shipping) {
                order.shipping = { receiverName: order.customerName, receiverContact: '', address: '' };
            }
            order.shipping.courier = courier;
            order.shipping.trackingNumber = trackingNumber;
            order.status = 'shipping';
        }
    }
}
