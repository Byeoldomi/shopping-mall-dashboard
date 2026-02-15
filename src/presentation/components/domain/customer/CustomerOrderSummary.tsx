'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { Customer } from '@/domain/entities/Customer';
import { ShoppingBag, CreditCard, PieChart, Star } from 'lucide-react';

interface CustomerOrderSummaryProps {
    customer: Customer;
}

export function CustomerOrderSummary({ customer }: CustomerOrderSummaryProps) {
    const stats = [
        {
            title: '총 주문',
            value: `${customer.orderCount}건`,
            icon: ShoppingBag,
            color: 'text-blue-600',
            bg: 'bg-blue-100'
        },
        {
            title: '총 구매액',
            value: `₩${customer.totalSpent.toLocaleString()}`,
            icon: CreditCard,
            color: 'text-green-600',
            bg: 'bg-green-100'
        },
        {
            title: '평균 주문액',
            value: `₩${customer.orderCount > 0 ? (customer.totalSpent / customer.orderCount).toLocaleString() : 0}`,
            icon: PieChart,
            color: 'text-purple-600',
            bg: 'bg-purple-100'
        },
        {
            title: '등급',
            value: customer.isVip ? 'VIP' : '일반',
            icon: Star,
            color: 'text-amber-500',
            bg: 'bg-amber-100',
            extra: customer.isVip ? <Star className="inline-block ml-1 h-4 w-4 fill-amber-500" /> : null
        }
    ];

    return (
        <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
                <Card key={idx}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        <div className={`p-2 rounded-full ${stat.bg}`}>
                            <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {stat.value}
                            {stat.extra}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
