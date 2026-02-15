import { useState, useEffect, useCallback } from 'react';
import { SalesAnalysis } from '../../domain/entities/SalesAnalysis';
import { GetSalesAnalysisUseCase } from '../../application/use-cases/sales/GetSalesAnalysisUseCase';
import { MockSalesRepository } from '../../infrastructure/repositories/MockSalesRepository';

export const useSalesViewModel = () => {
    const [period, setPeriod] = useState<'week' | 'month' | 'quarter'>('month');
    const [data, setData] = useState<SalesAnalysis | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSalesData = useCallback(async (currentPeriod: 'week' | 'month' | 'quarter') => {
        setLoading(true);
        setError(null);
        try {
            // 실제 환경에서는 DI를 통해 주입받아야 하지만, 여기서는 직접 생성
            const repository = new MockSalesRepository();
            const useCase = new GetSalesAnalysisUseCase(repository);
            const result = await useCase.execute(currentPeriod);
            setData(result);
        } catch (err) {
            setError('데이터를 불러오는 중 오류가 발생했습니다.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchSalesData(period);
    }, [period, fetchSalesData]);

    const handlePeriodChange = (newPeriod: 'week' | 'month' | 'quarter') => {
        setPeriod(newPeriod);
    };

    return {
        period,
        data,
        loading,
        error,
        handlePeriodChange,
    };
};
