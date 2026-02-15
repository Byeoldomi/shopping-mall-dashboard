'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { DashboardStats } from '@/domain/entities/DashboardStats';
import {
    TrendingUp,
    TrendingDown,
    ShoppingCart,
    Users,
    DollarSign,
    AlertTriangle
} from 'lucide-react';
import { cn } from '@/shared/utils/cn';

interface SummaryCardsProps {
    stats: DashboardStats;
}

export function SummaryCards({ stats }: SummaryCardsProps) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('ko-KR', {
            style: 'currency',
            currency: 'KRW',
        }).format(amount);
    };

    const cards = [
        {
            title: '오늘 매출',
            value: formatCurrency(stats.todayRevenue.amount),
            change: `${stats.todayRevenue.changePercent}%`,
            isPositive: stats.todayRevenue.changePercent > 0,
            icon: DollarSign,
            color: 'text-blue-600',
            bgColor: 'bg-blue-50',
        },
        {
            title: '신규 주문',
            value: `${stats.newOrders.count}건`,
            change: `${stats.newOrders.change}건`,
            isPositive: stats.newOrders.change > 0,
            icon: ShoppingCart,
            color: 'text-green-600',
            bgColor: 'bg-green-50',
        },
        {
            title: '신규 고객',
            value: `${stats.newCustomers.count}명`,
            change: `${stats.newCustomers.change}명`,
            isPositive: stats.newCustomers.change > 0,
            icon: Users,
            color: 'text-purple-600',
            bgColor: 'bg-purple-50',
        },
        {
            title: '재고 부족 상품',
            value: `${stats.lowStockItems.count}개`,
            change: '관리가 필요합니다',
            isPositive: false,
            icon: AlertTriangle,
            color: 'text-red-600',
            bgColor: 'bg-red-50',
            isWarning: true,
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {cards.map((card) => {
                const Icon = card.icon;
                return (
                    <Card key={card.title} className="border-none shadow-sm hover:shadow-md transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-500">
                                {card.title}
                            </CardTitle>
                            <div className={cn("p-2 rounded-lg", card.bgColor)}>
                                <Icon className={cn("w-5 h-5", card.color)} />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{card.value}</div>
                            <div className="flex items-center mt-1">
                                {card.isWarning ? (
                                    <span className="text-xs text-red-500 font-medium">
                                        {card.change}
                                    </span>
                                ) : (
                                    <>
                                        {card.isPositive ? (
                                            <TrendingUp className="w-3 h-3 text-green-500 mr-1" />
                                        ) : (
                                            <TrendingDown className="w-3 h-3 text-red-500 mr-1" />
                                        )}
                                        <span className={cn(
                                            "text-xs font-medium",
                                            card.isPositive ? "text-green-500" : "text-red-500"
                                        )}>
                                            {card.isPositive ? '+' : ''}{card.change}
                                        </span>
                                        <span className="text-xs text-gray-400 ml-1">전일 대비</span>
                                    </>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
