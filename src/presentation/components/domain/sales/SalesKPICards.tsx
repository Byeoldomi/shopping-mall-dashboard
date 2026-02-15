import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { SalesKPI } from '../../../../domain/entities/SalesAnalysis';
import { TrendingUp, TrendingDown, Minus, DollarSign, ShoppingCart, Target, UserCheck } from 'lucide-react';
import { cn } from '../../../../shared/utils/cn'; // Assuming this utility exists or I'll create it

interface Props {
    kpis: {
        totalSales: SalesKPI;
        orderCount: SalesKPI;
        averageOrderValue: SalesKPI;
        conversionRate: SalesKPI;
    };
}

const KPICard = ({ kpi, icon: Icon }: { kpi: SalesKPI; icon: any }) => {
    const isPositive = kpi.trend === 'up';
    const isNegative = kpi.trend === 'down';

    const formatValue = (val: number, format: string) => {
        if (format === 'currency') return `\u20a9${val.toLocaleString()}`;
        if (format === 'percentage') return `${val}%`;
        return val.toLocaleString();
    };

    return (
        <Card className="overflow-hidden border-none shadow-md bg-white/50 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.label}</CardTitle>
                <div className="p-2 bg-primary/10 rounded-full">
                    <Icon className="h-4 w-4 text-primary" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{formatValue(kpi.value, kpi.format)}</div>
                <div className="flex items-center mt-1">
                    {isPositive && <TrendingUp className="h-4 w-4 text-emerald-500 mr-1" />}
                    {isNegative && <TrendingDown className="h-4 w-4 text-rose-500 mr-1" />}
                    {!isPositive && !isNegative && <Minus className="h-4 w-4 text-muted-foreground mr-1" />}
                    <span className={cn(
                        "text-xs font-medium",
                        isPositive ? "text-emerald-500" : isNegative ? "text-rose-500" : "text-muted-foreground"
                    )}>
                        {kpi.changePercentage}%
                    </span>
                    <span className="text-xs text-muted-foreground ml-1">전월 대비</span>
                </div>
            </CardContent>
        </Card>
    );
};

export const SalesKPICards: React.FC<Props> = ({ kpis }) => {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <KPICard kpi={kpis.totalSales} icon={DollarSign} />
            <KPICard kpi={kpis.orderCount} icon={ShoppingCart} />
            <KPICard kpi={kpis.averageOrderValue} icon={Target} />
            <KPICard kpi={kpis.conversionRate} icon={UserCheck} />
        </div>
    );
};
