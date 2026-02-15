'use client';

import React from 'react';
import { ProductDto } from '@/application/dtos/ProductDto';
import { Button } from '@/presentation/components/ui/button';
import { cn } from '@/shared/utils/cn';

interface ProductTableProps {
    products: ProductDto[];
    selectedIds: string[];
    onToggleSelect: (id: string) => void;
    onToggleSelectAll: (ids: string[]) => void;
}

export const ProductTable: React.FC<ProductTableProps> = ({
    products,
    selectedIds,
    onToggleSelect,
    onToggleSelectAll,
}) => {
    const isAllSelected = products.length > 0 && selectedIds.length === products.length;

    return (
        <div className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                        <tr>
                            <th className="px-4 py-3 w-10">
                                <input
                                    type="checkbox"
                                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                    checked={isAllSelected}
                                    onChange={() => onToggleSelectAll(products.map(p => p.id))}
                                />
                            </th>
                            <th className="px-4 py-3">이미지</th>
                            <th className="px-4 py-3">상품명</th>
                            <th className="px-4 py-3">카테고리</th>
                            <th className="px-4 py-3 text-right">가격</th>
                            <th className="px-4 py-3 text-right">재고</th>
                            <th className="px-4 py-3">상태</th>
                            <th className="px-4 py-3">등록일</th>
                            <th className="px-4 py-3 text-center">관리</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-4 py-3">
                                    <input
                                        type="checkbox"
                                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                        checked={selectedIds.includes(product.id)}
                                        onChange={() => onToggleSelect(product.id)}
                                    />
                                </td>
                                <td className="px-4 py-3">
                                    <div className="w-10 h-10 rounded border border-slate-100 overflow-hidden bg-slate-50">
                                        {product.imageUrl ? (
                                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400">No Image</div>
                                        )}
                                    </div>
                                </td>
                                <td className="px-4 py-3 font-medium text-slate-900">{product.name}</td>
                                <td className="px-4 py-3 text-slate-500">{product.category}</td>
                                <td className="px-4 py-3 text-right text-slate-900 font-medium">
                                    {product.price.toLocaleString()}원
                                </td>
                                <td className={cn(
                                    "px-4 py-3 text-right",
                                    product.stock < 10 ? "text-red-500 font-bold" : "text-slate-900"
                                )}>
                                    {product.stock.toLocaleString()}
                                </td>
                                <td className="px-4 py-3">
                                    <span className={cn(
                                        "px-2 py-1 rounded-full text-xs font-semibold",
                                        product.status === 'normal' && "bg-green-100 text-green-700",
                                        product.status === 'low_stock' && "bg-amber-100 text-amber-700",
                                        product.status === 'out_of_stock' && "bg-red-100 text-red-700"
                                    )}>
                                        {product.statusLabel}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-slate-500">{product.createdAt}</td>
                                <td className="px-4 py-3 text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button className="text-blue-600 hover:underline">수정</button>
                                        <button className="text-red-600 hover:underline">삭제</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
