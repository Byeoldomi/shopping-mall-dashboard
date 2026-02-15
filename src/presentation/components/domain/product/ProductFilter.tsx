'use client';

import React from 'react';
import { Input } from '@/presentation/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/presentation/components/ui/select';
import { Category, ProductStatus } from '@/domain/entities/Product';

interface ProductFilterProps {
    search: string;
    onSearchChange: (value: string) => void;
    category: Category | 'all';
    onCategoryChange: (value: Category | 'all') => void;
    status: ProductStatus | 'all';
    onStatusChange: (value: ProductStatus | 'all') => void;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
    search,
    onSearchChange,
    category,
    onCategoryChange,
    status,
    onStatusChange,
}) => {
    return (
        <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-lg border border-slate-200">
            <div className="flex-1 min-w-[200px]">
                <Input
                    placeholder="상품명 검색..."
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full"
                />
            </div>
            <div className="w-[150px]">
                <Select value={category} onValueChange={(v) => onCategoryChange(v as Category | 'all')}>
                    <SelectTrigger>
                        <SelectValue placeholder="카테고리" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">전체 카테고리</SelectItem>
                        <SelectItem value="electronics">전자제품</SelectItem>
                        <SelectItem value="clothing">의류</SelectItem>
                        <SelectItem value="food">식품</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="w-[150px]">
                <Select value={status} onValueChange={(v) => onStatusChange(v as ProductStatus | 'all')}>
                    <SelectTrigger>
                        <SelectValue placeholder="재고 상태" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">전체 상태</SelectItem>
                        <SelectItem value="normal">정상</SelectItem>
                        <SelectItem value="low_stock">부족</SelectItem>
                        <SelectItem value="out_of_stock">품절</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
};
