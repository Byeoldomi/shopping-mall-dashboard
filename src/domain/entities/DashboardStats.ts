export interface DashboardStats {
    todayRevenue: {
        amount: number;
        changePercent: number;
    };
    newOrders: {
        count: number;
        change: number;
    };
    newCustomers: {
        count: number;
        change: number;
    };
    lowStockItems: {
        count: number;
    };
}

export interface RevenueData {
    name: string; // Day of the week (월, 화, ...)
    revenue: number;
}

export interface CategoryData {
    name: string;
    value: number;
}

export interface DashboardSummary {
    stats: DashboardStats;
    weeklyRevenue: RevenueData[];
    categoryDistribution: CategoryData[];
}
