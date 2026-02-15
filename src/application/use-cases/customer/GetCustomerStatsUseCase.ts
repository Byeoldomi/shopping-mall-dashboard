import { ICustomerRepository } from '../../../domain/repositories/ICustomerRepository';
import { CustomerStats } from '../../../domain/entities/Customer';

export class GetCustomerStatsUseCase {
    constructor(private readonly customerRepository: ICustomerRepository) { }

    async execute(): Promise<CustomerStats> {
        return this.customerRepository.getStats();
    }
}
