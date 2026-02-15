import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Users, UserPlus, Star } from 'lucide-react';
import { CustomerStats as CustomerStatsType } from '../../../../domain/entities/Customer';

interface CustomerStatsProps {
    stats: CustomerStatsType | null;
    isLoading: boolean;
}

export const CustomerStats: React.FC<CustomerStatsProps> = ({ stats, isLoading }) => {
    if (isLoading || !stats) {
        return <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse h-32 bg-gray-100" />
            ))}
        </div>;
    }

    const statItems = [
        {
            title: '총 고객 수',
            value: stats.totalCustomers.toLocaleString(),
            unit: '명',
            icon: Users,
            color: 'text-blue-600',
            bg: 'bg-blue-50'
        },
        {
            title: '이번달 신규',
            value: stats.newCustomersThisMonth.toLocaleString(),
            unit: '명',
            icon: UserPlus,
            color: 'text-green-600',
            bg: 'bg-green-50'
        },
        {
            title: 'VIP',
            value: stats.vipCount.toLocaleString(),
            unit: '명',
            icon: Star,
            color: 'text-yellow-600',
            bg: 'bg-yellow-50'
        }
    ];

    return (
        <div className="grid gap-4 md:grid-cols-3">
            {statItems.map((item, index) => (
                <Card key={index} className="overflow-hidden border-none shadow-sm bg-white hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-gray-500">{item.title}</CardTitle>
                        <div className={`p-2 rounded-full ${item.bg}`}>
                            <item.icon className={`h-4 w-4 ${item.color}`} />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold flex items-baseline gap-1">
                            {item.value}
                            <span className="text-sm font-normal text-gray-400">{item.unit}</span>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};
