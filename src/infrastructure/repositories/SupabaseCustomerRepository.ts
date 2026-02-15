import { ICustomerRepository, CustomerSortOption } from '../../domain/repositories/ICustomerRepository';
import { Customer, CustomerStats } from '../../domain/entities/Customer';

export class SupabaseCustomerRepository implements ICustomerRepository {
    private mockCustomers: Customer[] = [
        {
            id: '1',
            name: '김철수',
            email: 'chulsoo@example.com',
            phone: '010-1234-5678',
            orderCount: 15,
            totalSpent: 4500000,
            createdAt: '2025-05-12T10:00:00Z',
            isVip: true,
            preferredCategories: [
                { name: '전자기기', percentage: 80 },
                { name: '의류', percentage: 15 },
                { name: '기타', percentage: 5 }
            ]
        },
        {
            id: '2',
            name: '박지민',
            email: 'jimin.park@example.com',
            phone: '010-2345-6789',
            orderCount: 8,
            totalSpent: 450000,
            createdAt: '2025-11-20T14:30:00Z',
            isVip: false,
            preferredCategories: [
                { name: '의류', percentage: 70 },
                { name: '식품', percentage: 20 },
                { name: '기타', percentage: 10 }
            ]
        },
        {
            id: '3',
            name: '최유진',
            email: 'ujin.choi@example.com',
            phone: '010-3456-7890',
            orderCount: 23,
            totalSpent: 3500000,
            createdAt: '2025-03-05T09:15:00Z',
            isVip: true,
            preferredCategories: [
                { name: '화장품', percentage: 60 },
                { name: '의류', percentage: 30 },
                { name: '기타', percentage: 10 }
            ]
        }
    ];

    async findAll(options: {
        search?: string;
        sortBy?: CustomerSortOption;
        page?: number;
        pageSize?: number;
    }): Promise<{
        customers: Customer[];
        totalCount: number;
    }> {
        let filtered = [...this.mockCustomers];

        if (options.search) {
            const searchLower = options.search.toLowerCase();
            filtered = filtered.filter(c =>
                c.name.toLowerCase().includes(searchLower) ||
                c.email.toLowerCase().includes(searchLower)
            );
        }

        if (options.sortBy) {
            filtered.sort((a, b) => {
                if (options.sortBy === 'totalSpent') {
                    return b.totalSpent - a.totalSpent;
                } else {
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                }
            });
        }

        const totalCount = filtered.length;
        const page = options.page || 1;
        const pageSize = options.pageSize || 6;
        const start = (page - 1) * pageSize;
        const customers = filtered.slice(start, start + pageSize);

        return {
            customers,
            totalCount
        };
    }

    async getStats(): Promise<CustomerStats> {
        return {
            totalCustomers: 1234,
            newCustomersThisMonth: 56,
            vipCount: 23
        };
    }

    async findById(id: string): Promise<Customer | null> {
        const customer = this.mockCustomers.find(c => c.id === id);
        return customer || null;
    }
}
