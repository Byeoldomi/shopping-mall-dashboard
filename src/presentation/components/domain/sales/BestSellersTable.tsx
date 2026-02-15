import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { BestSeller } from '../../../../domain/entities/SalesAnalysis';

interface Props {
    data: BestSeller[];
}

export const BestSellersTable: React.FC<Props> = ({ data }) => {
    return (
        <Card className="border-none shadow-md bg-white/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="text-lg font-bold">베스트셀러 (Top 5)</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {data.map((item) => (
                        <div key={item.id} className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                                    {item.rank}
                                </span>
                                <span className="font-medium">{item.name}</span>
                            </div>
                            <span className="text-sm font-semibold">{item.salesCount.toLocaleString()}개</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};
