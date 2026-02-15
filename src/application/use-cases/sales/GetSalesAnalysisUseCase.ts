import { SalesAnalysis } from '../../../domain/entities/SalesAnalysis';
import { ISalesRepository } from '../../../domain/repositories/ISalesRepository';

export class GetSalesAnalysisUseCase {
    constructor(private salesRepository: ISalesRepository) { }

    async execute(period: 'week' | 'month' | 'quarter'): Promise<SalesAnalysis> {
        return await this.salesRepository.getSalesAnalysis(period);
    }
}
