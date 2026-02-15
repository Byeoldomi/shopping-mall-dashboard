'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { Customer } from '@/domain/entities/Customer';

interface PreferredCategoryChartProps {
    customer: Customer;
}

export function PreferredCategoryChart({ customer }: PreferredCategoryChartProps) {
    const categories = customer.preferredCategories || [];

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg font-bold">선호 카테고리</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {categories.length === 0 ? (
                    <p className="text-center py-10 text-muted-foreground text-sm">데이터가 없습니다.</p>
                ) : (
                    categories.map((category, idx) => (
                        <div key={idx} className="space-y-1">
                            <div className="flex justify-between text-sm">
                                <span>{category.name}</span>
                                <span className="font-bold">{category.percentage}%</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-2">
                                <div
                                    className="bg-primary rounded-full h-2 transition-all"
                                    style={{ width: `${category.percentage}%` }}
                                />
                            </div>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}
