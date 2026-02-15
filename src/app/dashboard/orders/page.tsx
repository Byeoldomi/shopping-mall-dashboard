'use client';

import React from 'react';
import { useOrderListViewModel } from '@/presentation/hooks/useOrderListViewModel';
import { GetOrderListUseCase } from '@/application/use-cases/order/GetOrderListUseCase';
import { SupabaseOrderRepository } from '@/infrastructure/repositories/SupabaseOrderRepository';
import { OrderStatusBar } from '@/presentation/components/domain/order/OrderStatusBar';
import { OrderFilterBar } from '@/presentation/components/domain/order/OrderFilterBar';
import { OrderTable } from '@/presentation/components/domain/order/OrderTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { Info } from 'lucide-react';

// 의존성 주입 (Client Component에서의 수동 DI 예시)
const orderRepository = new SupabaseOrderRepository();
const getOrderListUseCase = new GetOrderListUseCase(orderRepository);

export default function OrderManagementPage() {
    const vm = useOrderListViewModel(getOrderListUseCase);

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">주문 관리</h1>
            </div>

            <Card className="border-none shadow-sm">
                <CardHeader className="pb-0 px-0">
                    <OrderStatusBar
                        activeStatus={vm.activeStatus}
                        counts={vm.counts}
                        onStatusChange={vm.handleStatusChange}
                    />
                </CardHeader>
                <CardContent className="pt-6 space-y-6 px-0 md:px-6">
                    <OrderFilterBar
                        search={vm.search}
                        startDate={vm.startDate}
                        endDate={vm.endDate}
                        onSearch={vm.handleSearch}
                        onDateChange={vm.handleDateChange}
                    />

                    <OrderTable
                        orders={vm.orders}
                        isLoading={vm.isLoading}
                    />

                    <div className="flex items-center gap-2 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                        <Info className="h-4 w-4" />
                        주문 정보: {vm.counts.all}건 중 {vm.orders.length}건 표시됨
                        <span className="ml-auto">
                            오늘 처리해야 할 주문: <span className="text-lg font-bold underline decoration-blue-300 decoration-2 underline-offset-4">{vm.totalTodayCount}건</span>
                        </span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
