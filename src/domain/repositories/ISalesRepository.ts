import { SalesAnalysis } from '../entities/SalesAnalysis';

export interface ISalesRepository {
    getSalesAnalysis(period: 'week' | 'month' | 'quarter'): Promise<SalesAnalysis>;
}
