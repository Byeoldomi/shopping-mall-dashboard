import { useState, useEffect } from 'react';
import { GetDashboardSummaryUseCase } from '../../application/use-cases/dashboard/GetDashboardSummaryUseCase';
import { DashboardSummary } from '../../domain/entities/DashboardStats';
import { Order } from '../../domain/entities/Order';

export function useDashboardViewModel(useCase: GetDashboardSummaryUseCase) {
    const [summary, setSummary] = useState<DashboardSummary | null>(null);
    const [recentOrders, setRecentOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadData = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await useCase.execute();
            setSummary(result.summary);
            setRecentOrders(result.recentOrders);
        } catch (err) {
            setError(err instanceof Error ? err.message : '데이터 로드 중 알 수 없는 에러가 발생했습니다.');
            setSummary(null);
            setRecentOrders([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, [useCase]);

    return {
        summary,
        recentOrders,
        isLoading,
        error,
        refresh: loadData
    };
}
