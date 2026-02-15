'use client';

import React, { useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Input } from '@/presentation/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/presentation/components/ui/select';
import { Button } from '@/presentation/components/ui/button';
import { CustomerStats } from '@/presentation/components/domain/customer/CustomerStats';
import { CustomerTable } from '@/presentation/components/domain/customer/CustomerTable';
import { useCustomerViewModel } from '@/presentation/hooks/useCustomerViewModel';
import { GetCustomerListUseCase } from '@/application/use-cases/customer/GetCustomerListUseCase';
import { GetCustomerStatsUseCase } from '@/application/use-cases/customer/GetCustomerStatsUseCase';
import { SupabaseCustomerRepository } from '@/infrastructure/repositories/SupabaseCustomerRepository';
import { CustomerSortOption } from '@/domain/repositories/ICustomerRepository';

export default function CustomerManagementPage() {
    // 의존성 주입 (실제 환경에서는 DI 컨테이너나 Context를 사용할 수 있으나 여기서는 직접 생성)
    const repository = useMemo(() => new SupabaseCustomerRepository(), []);
    const getCustomerListUseCase = useMemo(() => new GetCustomerListUseCase(repository), [repository]);
    const getCustomerStatsUseCase = useMemo(() => new GetCustomerStatsUseCase(repository), [repository]);

    const {
        customers,
        stats,
        totalCount,
        isLoading,
        search,
        setSearch,
        sortBy,
        setSortBy,
        page,
        setPage,
        pageSize
    } = useCustomerViewModel(getCustomerListUseCase, getCustomerStatsUseCase);

    const totalPages = Math.ceil(totalCount / pageSize);

    return (
        <div className="flex flex-col gap-8 p-8 max-w-[1400px] mx-auto">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">고객 관리</h1>
                <p className="text-gray-500">쇼핑몰 고객들의 정보를 조회하고 관리할 수 있습니다.</p>
            </div>

            <CustomerStats stats={stats} isLoading={isLoading} />

            <div className="flex flex-col gap-4">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            placeholder="이름 또는 이메일 검색"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <div className="w-full md:w-48">
                        <Select
                            value={sortBy}
                            onValueChange={(v) => setSortBy(v as CustomerSortOption)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="정렬 기준" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="createdAt">가입일순</SelectItem>
                                <SelectItem value="totalSpent">구매금액순</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <CustomerTable customers={customers} isLoading={isLoading} />

                {!isLoading && (
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 border-t border-gray-100">
                        <div className="text-sm text-gray-500">
                            총 <span className="font-semibold text-gray-900">{totalCount.toLocaleString()}</span>명 중 {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, totalCount)}명 표시
                        </div>
                        <div className="flex items-center gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="h-8 w-8 p-0"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <div className="flex items-center gap-1">
                                {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => (
                                    <Button
                                        key={i}
                                        variant={page === i + 1 ? 'default' : 'ghost'}
                                        size="sm"
                                        onClick={() => setPage(i + 1)}
                                        className="h-8 w-8 p-0 text-sm"
                                    >
                                        {i + 1}
                                    </Button>
                                ))}
                                {totalPages > 5 && <span className="text-gray-400 mx-1">...</span>}
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="h-8 w-8 p-0"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
