"use client";

import React from 'react';
import { useSalesViewModel } from '../../../presentation/hooks/useSalesViewModel';
import { SalesKPICards } from '../../../presentation/components/domain/sales/SalesKPICards';
import { DailySalesChart } from '../../../presentation/components/domain/sales/DailySalesChart';
import { BestSellersTable } from '../../../presentation/components/domain/sales/BestSellersTable';
import { RegionalSalesChart } from '../../../presentation/components/domain/sales/RegionalSalesChart';
import { AIInsights } from '../../../presentation/components/domain/sales/AIInsights';
import { Button } from '../../../presentation/components/ui/button';
import { Download, Calendar } from 'lucide-react';

export default function SalesAnalysisPage() {
    const { period, data, loading, error, handlePeriodChange } = useSalesViewModel();

    if (error) {
        return (
            <div className="flex h-[400px] items-center justify-center p-6 text-rose-500 font-medium">
                {error}
            </div>
        );
    }

    return (
        <div className="flex flex-col space-y-8 p-8 bg-slate-50/50 min-h-screen">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">매출 분석</h1>
                    <p className="text-muted-foreground mt-1">쇼핑몰의 실시간 매출 데이터 및 통계를 확인하세요.</p>
                </div>

                <div className="flex items-center space-x-3">
                    <div className="relative inline-block w-40">
                        <select
                            value={period}
                            onChange={(e) => handlePeriodChange(e.target.value as any)}
                            className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-4 py-2 pr-10 text-sm font-medium focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm transition-all"
                        >
                            <option value="week">이번 주</option>
                            <option value="month">이번 달</option>
                            <option value="quarter">이번 분기</option>
                        </select>
                        <Calendar className="absolute right-3 top-2.5 h-4 w-4 text-slate-500 pointer-events-none" />
                    </div>
                    <Button variant="outline" className="flex items-center space-x-2 bg-white shadow-sm">
                        <Download className="h-4 w-4" />
                        <span>내보내기</span>
                    </Button>
                </div>
            </div>

            {loading && !data ? (
                <div className="flex h-[400px] items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                </div>
            ) : data && (
                <>
                    {/* KPI Section */}
                    <SalesKPICards kpis={data.kpis} />

                    {/* Main Chart Section */}
                    <div className="grid gap-6 grid-cols-1">
                        <DailySalesChart data={data.dailyTrend} />
                    </div>

                    {/* Secondary Sections */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <div className="lg:col-span-1">
                            <BestSellersTable data={data.bestSellers} />
                        </div>
                        <div className="lg:col-span-1">
                            <RegionalSalesChart data={data.regionalDistribution} />
                        </div>
                        <div className="lg:col-span-1">
                            <AIInsights insights={data.aiInsights} />
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
