import { DashboardSummary } from '../entities/DashboardStats';
import { Order } from '../entities/Order';

export interface IDashboardRepository {
    getSummary(): Promise<DashboardSummary>;
    getRecentOrders(limit: number): Promise<Order[]>;
}
