'use client';

import { useMemo } from 'react';
import { Sidebar } from '@/presentation/components/layout/Sidebar';
import { SummaryCards } from '@/presentation/components/dashboard/SummaryCards';
import { DashboardCharts } from '@/presentation/components/dashboard/DashboardCharts';
import { RecentOrdersTable } from '@/presentation/components/dashboard/RecentOrdersTable';
import { useDashboardViewModel } from '@/presentation/hooks/useDashboardViewModel';
import { GetDashboardSummaryUseCase } from '@/application/use-cases/dashboard/GetDashboardSummaryUseCase';
import { SupabaseDashboardRepository } from '@/infrastructure/repositories/SupabaseDashboardRepository';
import { Button } from '@/presentation/components/ui/button';
import { LayoutDashboard, LogOut, RefreshCcw } from 'lucide-react';
import { createClient } from '@/infrastructure/config/supabase';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
    const router = useRouter();
    const supabase = createClient();

    // Dependency Injection
    const useCase = useMemo(() => {
        const repository = new SupabaseDashboardRepository();
        return new GetDashboardSummaryUseCase(repository);
    }, []);

    const { summary, recentOrders, isLoading, error, refresh } = useDashboardViewModel(useCase);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
        router.refresh();
    };

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
                <div className="bg-white p-8 rounded-xl shadow-sm max-w-md w-full text-center">
                    <h2 className="text-xl font-bold text-red-600 mb-2">오류가 발생했습니다</h2>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <Button onClick={() => refresh()} className="w-full">
                        다시 시도
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />

            <main className="flex-1 p-8 overflow-y-auto">
                <header className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <LayoutDashboard className="w-6 h-6 text-blue-600" />
                            대시보드 개요
                        </h1>
                        <p className="text-gray-500 text-sm mt-1">
                            오늘의 상점 현황을 한눈에 확인하세요.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => refresh()}
                            disabled={isLoading}
                            className="bg-white"
                        >
                            <RefreshCcw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
                            새로고침
                        </Button>
                        <Button variant="ghost" size="sm" onClick={handleLogout} className="text-gray-500">
                            <LogOut className="w-4 h-4 mr-2" />
                            로그아웃
                        </Button>
                    </div>
                </header>

                {isLoading && !summary ? (
                    <div className="flex items-center justify-center h-[400px]">
                        <div className="animate-pulse text-gray-400">데이터를 불러오는 중...</div>
                    </div>
                ) : (
                    <>
                        {summary && <SummaryCards stats={summary.stats} />}

                        {summary && (
                            <DashboardCharts
                                revenueData={summary.weeklyRevenue}
                                categoryData={summary.categoryDistribution}
                            />
                        )}

                        <RecentOrdersTable orders={recentOrders} />
                    </>
                )}
            </main>
        </div>
    );
}

// Helper to use cn in this file if needed, though it's better to import
import { cn } from '@/shared/utils/cn';
