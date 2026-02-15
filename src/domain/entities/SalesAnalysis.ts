export interface SalesKPI {
    label: string;
    value: number;
    changeValue: number;
    changePercentage: number;
    trend: 'up' | 'down' | 'neutral';
    format: 'currency' | 'number' | 'percentage';
}

export interface DailySalesData {
    date: string;
    amount: number;
}

export interface BestSeller {
    id: string;
    name: string;
    rank: number;
    salesCount: number;
}

export interface RegionalSales {
    region: string;
    percentage: number;
}

export interface SalesAnalysis {
    period: 'week' | 'month' | 'quarter';
    kpis: {
        totalSales: SalesKPI;
        orderCount: SalesKPI;
        averageOrderValue: SalesKPI;
        conversionRate: SalesKPI;
    };
    dailyTrend: DailySalesData[];
    bestSellers: BestSeller[];
    regionalDistribution: RegionalSales[];
    aiInsights: string[];
}
