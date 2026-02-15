"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { RegionalSales } from '../../../../domain/entities/SalesAnalysis';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
    data: RegionalSales[];
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#6366f1'];

export const RegionalSalesChart: React.FC<Props> = ({ data }) => {
    return (
        <Card className="border-none shadow-md bg-white/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="text-lg font-bold">지역별 판매</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout="vertical" data={data} margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E2E8F0" />
                            <XAxis type="number" hide />
                            <YAxis
                                type="category"
                                dataKey="region"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 13, fontWeight: 500 }}
                            />
                            <Tooltip
                                formatter={(value: number | undefined) => [`${value}%`, '비중']}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="percentage" radius={[0, 4, 4, 0]} barSize={20}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
};
