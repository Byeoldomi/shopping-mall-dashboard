'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { Button } from '@/presentation/components/ui/button';
import { ProductTable } from '@/presentation/components/domain/product/ProductTable';
import { ProductFilter } from '@/presentation/components/domain/product/ProductFilter';
import { useProductListViewModel } from '@/presentation/hooks/useProductListViewModel';
import { GetProductsUseCase } from '@/application/use-cases/product/GetProductsUseCase';
import { SupabaseProductRepository } from '@/infrastructure/repositories/SupabaseProductRepository';
import { Plus, ChevronLeft, ChevronRight, Edit, Trash2 } from 'lucide-react';

export default function ProductListPage() {
    // DI (이후에는 Provider나 전역 Container를 통해 관리하는 것이 더 깔끔함)
    const repository = useMemo(() => new SupabaseProductRepository(), []);
    const useCase = useMemo(() => new GetProductsUseCase(repository), [repository]);

    const vm = useProductListViewModel(useCase);

    const totalPages = Math.ceil(vm.total / 10) || 1;

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">상품 관리</h1>
                    <p className="text-slate-500 text-sm mt-1">쇼핑몰의 상품을 등록하고 관리할 수 있습니다.</p>
                </div>
                <Link href="/dashboard/products/new">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                        <Plus size={18} />
                        상품 등록
                    </Button>
                </Link>
            </div>

            <ProductFilter
                search={vm.search}
                onSearchChange={vm.setSearch}
                category={vm.category}
                onCategoryChange={vm.setCategory}
                status={vm.status}
                onStatusChange={vm.setStatus}
            />

            <div className="space-y-4">
                <ProductTable
                    products={vm.products}
                    selectedIds={vm.selectedIds}
                    onToggleSelect={vm.toggleSelect}
                    onToggleSelectAll={vm.toggleSelectAll}
                />

                {/* 하단 툴바 및 페이지네이션 */}
                <div className="flex items-center justify-between bg-white p-4 rounded-lg border border-slate-200">
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-slate-500">
                            선택된 항목: <span className="font-bold text-blue-600">{vm.selectedIds.length}개</span>
                        </span>
                        <div className="h-4 w-[1px] bg-slate-200 mx-2" />
                        <Button variant="outline" size="sm" className="gap-1" disabled={vm.selectedIds.length === 0}>
                            <Edit size={14} />
                            일괄수정
                        </Button>
                        <Button variant="outline" size="sm" className="gap-1 text-red-600 hover:text-red-700" disabled={vm.selectedIds.length === 0}>
                            <Trash2 size={14} />
                            일괄삭제
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="outline"
                            size="icon"
                            disabled={vm.page === 1}
                            onClick={() => vm.setPage(p => Math.max(1, p - 1))}
                        >
                            <ChevronLeft size={18} />
                        </Button>
                        <div className="flex items-center gap-1">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                                <Button
                                    key={p}
                                    variant={vm.page === p ? "default" : "ghost"}
                                    size="sm"
                                    className={vm.page === p ? "bg-blue-600 hover:bg-blue-700" : ""}
                                    onClick={() => vm.setPage(p)}
                                >
                                    {p}
                                </Button>
                            ))}
                        </div>
                        <Button
                            variant="outline"
                            size="icon"
                            disabled={vm.page === totalPages}
                            onClick={() => vm.setPage(p => Math.min(totalPages, p + 1))}
                        >
                            <ChevronRight size={18} />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
