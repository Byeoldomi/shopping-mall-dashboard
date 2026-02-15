import { useState, useEffect, useCallback } from 'react';
import { Customer, CustomerStats } from '../../domain/entities/Customer';
import { CustomerSortOption } from '../../domain/repositories/ICustomerRepository';
import { GetCustomerListUseCase } from '../../application/use-cases/customer/GetCustomerListUseCase';
import { GetCustomerStatsUseCase } from '../../application/use-cases/customer/GetCustomerStatsUseCase';

export const useCustomerViewModel = (
    getCustomerListUseCase: GetCustomerListUseCase,
    getCustomerStatsUseCase: GetCustomerStatsUseCase
) => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [stats, setStats] = useState<CustomerStats | null>(null);
    const [totalCount, setTotalCount] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState<CustomerSortOption>('createdAt');
    const [page, setPage] = useState(1);
    const pageSize = 6;

    const loadData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const [listResponse, statsResponse] = await Promise.all([
                getCustomerListUseCase.execute({
                    search,
                    sortBy,
                    page,
                    pageSize
                }),
                getCustomerStatsUseCase.execute()
            ]);

            setCustomers(listResponse.customers);
            setTotalCount(listResponse.totalCount);
            setStats(statsResponse);
        } catch (err) {
            setError(err instanceof Error ? err.message : '데이터 로드 중 오류가 발생했습니다.');
        } finally {
            setIsLoading(false);
        }
    }, [getCustomerListUseCase, getCustomerStatsUseCase, search, sortBy, page]);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleSearch = (term: string) => {
        setSearch(term);
        setPage(1);
    };

    const handleSortChange = (option: CustomerSortOption) => {
        setSortBy(option);
        setPage(1);
    };

    return {
        customers,
        stats,
        totalCount,
        isLoading,
        error,
        search,
        setSearch: handleSearch,
        sortBy,
        setSortBy: handleSortChange,
        page,
        setPage,
        pageSize,
        refresh: loadData
    };
};
