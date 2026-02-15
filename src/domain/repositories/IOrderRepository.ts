import { Order, OrderStatus } from '../entities/Order';

export interface OrderFilters {
    status?: OrderStatus | 'all';
    search?: string;
    startDate?: string;
    endDate?: string;
}

export interface IOrderRepository {
    findAll(filters: OrderFilters): Promise<Order[]>;
    findById(id: string): Promise<Order | null>;
    getOrdersByCustomerId(customerId: string): Promise<Order[]>;
    countByStatus(): Promise<Record<OrderStatus | 'all', number>>;
    updateStatus(id: string, status: OrderStatus): Promise<void>;
    registerTracking(id: string, courier: string, trackingNumber: string): Promise<void>;
}
