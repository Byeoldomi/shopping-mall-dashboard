import { ISalesRepository } from '../../domain/repositories/ISalesRepository';
import { SalesAnalysis, SalesKPI, DailySalesData } from '../../domain/entities/SalesAnalysis';

export class MockSalesRepository implements ISalesRepository {
    async getSalesAnalysis(period: 'week' | 'month' | 'quarter'): Promise<SalesAnalysis> {
        // 시뮬레이션을 위해 응답 지연 추가
        await new Promise((resolve) => setTimeout(resolve, 500));

        return {
            period,
            kpis: this.generateKPIs(period),
            dailyTrend: this.generateDailyTrend(period),
            bestSellers: [
                { id: '1', name: '아이폰 15 Pro', rank: 1, salesCount: 156 },
                { id: '2', name: '맥북 에어 M3', rank: 2, salesCount: 89 },
                { id: '3', name: '에어팟 프로 2', rank: 3, salesCount: 234 },
                { id: '4', name: '갤럭시 S24 울트라', rank: 4, salesCount: 112 },
                { id: '5', name: '소니 WH-1000XM5', rank: 5, salesCount: 67 },
            ],
            regionalDistribution: [
                { region: '서울', percentage: 45 },
                { region: '경기', percentage: 28 },
                { region: '부산', percentage: 12 },
                { region: '기타', percentage: 15 },
            ],
            aiInsights: [
                '전자기기 매출이 전월 대비 23% 상승했습니다.',
                '경기 지역의 주문 건수가 지난주 대비 15% 증가하는 추세입니다.',
                '평균 객단가가 10만원선을 돌파하며 우상향하고 있습니다.',
            ],
        };
    }

    private generateKPIs(period: string): SalesAnalysis['kpis'] {
        return {
            totalSales: { label: '총 매출', value: 125600000, changeValue: 12000000, changePercentage: 10.5, trend: 'up', format: 'currency' },
            orderCount: { label: '주문 수', value: 3450, changeValue: 450, changePercentage: 15.0, trend: 'up', format: 'number' },
            averageOrderValue: { label: '객단가', value: 36400, changeValue: -1200, changePercentage: -3.2, trend: 'down', format: 'currency' },
            conversionRate: { label: '전환율', value: 4.2, changeValue: 0.8, changePercentage: 23.5, trend: 'up', format: 'percentage' },
        };
    }

    private generateDailyTrend(period: string): DailySalesData[] {
        const data: DailySalesData[] = [];
        const days = period === 'week' ? 7 : 30;
        const now = new Date();

        for (let i = days; i >= 1; i--) {
            const date = new Date(now);
            date.setDate(now.getDate() - i);
            data.push({
                date: date.toISOString().split('T')[0],
                amount: Math.floor(Math.random() * 5000000) + 1000000,
            });
        }
        return data;
    }
}
