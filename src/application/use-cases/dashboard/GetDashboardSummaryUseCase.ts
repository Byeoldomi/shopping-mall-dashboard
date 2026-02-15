import { DashboardSummary } from '../../../domain/entities/DashboardStats';
import { Order } from '../../../domain/entities/Order';
import { IDashboardRepository } from '../../../domain/repositories/IDashboardRepository';

export interface DashboardResponse {
    summary: DashboardSummary;
    recentOrders: Order[];
}

export class GetDashboardSummaryUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(): Promise<DashboardResponse> {
        const [summary, recentOrders] = await Promise.all([
            this.dashboardRepository.getSummary(),
            this.dashboardRepository.getRecentOrders(5)
        ]);

        return {
            summary,
            recentOrders
        };
    }
}
