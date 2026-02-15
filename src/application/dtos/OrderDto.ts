import { OrderStatus } from '../../domain/entities/Order';

export interface OrderDto {
    id: string;
    orderNumber: string;
    customerName: string;
    productName: string;
    amount: number;
    status: OrderStatus;
    createdAt: string;
}

export interface OrderListResponseDto {
    orders: OrderDto[];
    counts: Record<OrderStatus | 'all', number>;
    totalTodayCount: number;
}
