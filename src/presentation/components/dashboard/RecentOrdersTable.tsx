'use client';

import { Order } from '@/domain/entities/Order';
import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { cn } from '@/shared/utils/cn';
import Link from 'next/link';

interface RecentOrdersTableProps {
    orders: Order[];
}

const statusMap: Record<string, { label: string; color: string; bgColor: string }> = {
    pending: { label: '대기중', color: 'text-amber-600', bgColor: 'bg-amber-50' },
    processing: { label: '처리중', color: 'text-blue-600', bgColor: 'bg-blue-50' },
    shipped: { label: '배송중', color: 'text-purple-600', bgColor: 'bg-purple-50' },
    delivered: { label: '배송완료', color: 'text-green-600', bgColor: 'bg-green-50' },
    cancelled: { label: '취소됨', color: 'text-gray-600', bgColor: 'bg-gray-50' },
};

export function RecentOrdersTable({ orders }: RecentOrdersTableProps) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('ko-KR').format(amount) + '원';
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <Card className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base font-semibold">최근 주문 목록</CardTitle>
                <Link
                    href="/orders"
                    className="text-sm font-medium text-blue-600 hover:underline"
                >
                    전체 보기
                </Link>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-500 uppercase bg-gray-50/50">
                            <tr>
                                <th className="px-4 py-3 font-medium">주문번호</th>
                                <th className="px-4 py-3 font-medium">고객명</th>
                                <th className="px-4 py-3 font-medium">상품</th>
                                <th className="px-4 py-3 font-medium text-right">금액</th>
                                <th className="px-4 py-3 font-medium text-center">상태</th>
                                <th className="px-4 py-3 font-medium text-right">시간</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.map((order) => {
                                const status = statusMap[order.status] || statusMap.pending;
                                return (
                                    <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-4 py-4 font-medium text-gray-900">{order.orderNumber}</td>
                                        <td className="px-4 py-4">{order.customerName}</td>
                                        <td className="px-4 py-4 text-gray-600">{order.productName}</td>
                                        <td className="px-4 py-4 text-right font-semibold">
                                            {formatCurrency(order.amount)}
                                        </td>
                                        <td className="px-4 py-4 text-center">
                                            <span className={cn(
                                                "px-2.5 py-0.5 rounded-full text-xs font-semibold",
                                                status.color,
                                                status.bgColor
                                            )}>
                                                {status.label}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-right text-gray-500">
                                            {formatDate(order.createdAt)}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}
