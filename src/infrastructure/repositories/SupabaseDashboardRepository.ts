import { IDashboardRepository } from '../../domain/repositories/IDashboardRepository';
import { DashboardSummary } from '../../domain/entities/DashboardStats';
import { Order } from '../../domain/entities/Order';

export class SupabaseDashboardRepository implements IDashboardRepository {
    async getSummary(): Promise<DashboardSummary> {
        // 프로토타입을 위한 Mock 데이터
        return {
            stats: {
                todayRevenue: { amount: 1580000, changePercent: 12.5 },
                newOrders: { count: 48, change: 5 },
                newCustomers: { count: 15, change: 3 },
                lowStockItems: { count: 4 }
            },
            weeklyRevenue: [
                { name: '월', revenue: 1100000 },
                { name: '화', revenue: 1300000 },
                { name: '수', revenue: 1200000 },
                { name: '목', revenue: 1500000 },
                { name: '금', revenue: 1800000 },
                { name: '토', revenue: 2200000 },
                { name: '일', revenue: 1900000 }
            ],
            categoryDistribution: [
                { name: '의류', value: 400 },
                { name: '전자기기', value: 300 },
                { name: '액세서리', value: 300 },
                { name: '뷰티', value: 200 }
            ]
        };
    }

    async getRecentOrders(limit: number): Promise<Order[]> {
        // 프로토타입을 위한 Mock 데이터
        const orders: Order[] = [
            {
                id: '1',
                orderNumber: 'ORD-2024-001',
                customerName: '김철수',
                productName: '클래식 데님 팬츠',
                amount: 45000,
                status: 'delivered',
                createdAt: '2024-02-13T10:30:00Z'
            },
            {
                id: '2',
                orderNumber: 'ORD-2024-002',
                customerName: '이영희',
                productName: '무선 노이즈캔슬링 헤드폰',
                amount: 320000,
                status: 'shipping',
                createdAt: '2024-02-13T11:45:00Z'
            },
            {
                id: '3',
                orderNumber: 'ORD-2024-003',
                customerName: '박지민',
                productName: '미니멀 리넨 셔츠',
                amount: 58000,
                status: 'preparing',
                createdAt: '2024-02-13T13:20:00Z'
            },
            {
                id: '4',
                orderNumber: 'ORD-2024-004',
                customerName: '최유진',
                productName: '가죽 크로스백',
                amount: 125000,
                status: 'pending',
                createdAt: '2024-02-13T15:10:00Z'
            },
            {
                id: '5',
                orderNumber: 'ORD-2024-005',
                customerName: '정우성',
                productName: '심플 화이트 티셔츠',
                amount: 25000,
                status: 'preparing',
                createdAt: '2024-02-13T16:00:00Z'
            }
        ];
        return orders.slice(0, limit);
    }
}
