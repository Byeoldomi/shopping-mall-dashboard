import { useState, useEffect, useCallback } from 'react';
import { GetOrderListUseCase } from '../../application/use-cases/order/GetOrderListUseCase';
import { OrderDto } from '../../application/dtos/OrderDto';
import { OrderStatus } from '../../domain/entities/Order';

export const useOrderListViewModel = (getOrderListUseCase: GetOrderListUseCase) => {
    const [orders, setOrders] = useState<OrderDto[]>([]);
    const [counts, setCounts] = useState<Record<OrderStatus | 'all', number>>({
        all: 0,
        pending: 0,
        paid: 0,
        preparing: 0,
        shipping: 0,
        delivered: 0,
        cancelled: 0,
    });
    const [totalTodayCount, setTotalTodayCount] = useState(0);
    const [activeStatus, setActiveStatus] = useState<OrderStatus | 'all'>('all');
    const [search, setSearch] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const fetchOrders = useCallback(async () => {
        setIsLoading(true);
        try {
            const result = await getOrderListUseCase.execute({
                status: activeStatus,
                search,
                startDate,
                endDate,
            });
            setOrders(result.orders);
            setCounts(result.counts);
            setTotalTodayCount(result.totalTodayCount);
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setIsLoading(false);
        }
    }, [getOrderListUseCase, activeStatus, search, startDate, endDate]);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    const handleStatusChange = (status: OrderStatus | 'all') => {
        setActiveStatus(status);
    };

    const handleSearch = (value: string) => {
        setSearch(value);
    };

    const handleDateChange = (start: string, end: string) => {
        setStartDate(start);
        setEndDate(end);
    };

    return {
        orders,
        counts,
        totalTodayCount,
        activeStatus,
        search,
        startDate,
        endDate,
        isLoading,
        handleStatusChange,
        handleSearch,
        handleDateChange,
        refresh: fetchOrders,
    };
};
