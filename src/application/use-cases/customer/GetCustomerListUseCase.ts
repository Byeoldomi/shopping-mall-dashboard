import { ICustomerRepository, CustomerSortOption } from '../../../domain/repositories/ICustomerRepository';
import { Customer } from '../../../domain/entities/Customer';

export interface GetCustomerListOptions {
    search?: string;
    sortBy?: CustomerSortOption;
    page?: number;
    pageSize?: number;
}

export interface GetCustomerListResponse {
    customers: Customer[];
    totalCount: number;
}

export class GetCustomerListUseCase {
    constructor(private readonly customerRepository: ICustomerRepository) { }

    async execute(options: GetCustomerListOptions = {}): Promise<GetCustomerListResponse> {
        const {
            search,
            sortBy = 'createdAt',
            page = 1,
            pageSize = 6
        } = options;

        return this.customerRepository.findAll({
            search,
            sortBy,
            page,
            pageSize
        });
    }
}
