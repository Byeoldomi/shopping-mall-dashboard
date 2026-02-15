import { Customer, CustomerStats } from '../entities/Customer';

export type CustomerSortOption = 'createdAt' | 'totalSpent';

export interface ICustomerRepository {
    findAll(options: {
        search?: string;
        sortBy?: CustomerSortOption;
        page?: number;
        pageSize?: number;
    }): Promise<{
        customers: Customer[];
        totalCount: number;
    }>;
    getStats(): Promise<CustomerStats>;
    findById(id: string): Promise<Customer | null>;
}
