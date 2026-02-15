import React from 'react';
import { OrderDto } from '@/application/dtos/OrderDto';
import { OrderStatusBadge } from './OrderStatusBadge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/presentation/components/ui/table';

interface OrderTableProps {
    orders: OrderDto[];
    isLoading: boolean;
}

export const OrderTable: React.FC<OrderTableProps> = ({ orders, isLoading }) => {
    if (isLoading) {
        return <div className="py-20 text-center text-gray-500">데이터를 불러오는 중...</div>;
    }

    if (orders.length === 0) {
        return <div className="py-20 text-center text-gray-500">주문 내역이 없습니다.</div>;
    }

    return (
        <div className="border rounded-md">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>주문번호</TableHead>
                        <TableHead>고객명</TableHead>
                        <TableHead>상품요약</TableHead>
                        <TableHead className="text-right">결제금액</TableHead>
                        <TableHead className="text-center">주문상태</TableHead>
                        <TableHead className="text-right">주문일시</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {orders.map((order) => (
                        <TableRow key={order.id} className="cursor-pointer hover:bg-gray-50">
                            <TableCell className="font-medium">{order.orderNumber}</TableCell>
                            <TableCell>{order.customerName}</TableCell>
                            <TableCell className="max-w-xs truncate">{order.productName}</TableCell>
                            <TableCell className="text-right font-semibold">
                                {order.amount.toLocaleString()}원
                            </TableCell>
                            <TableCell className="text-center">
                                <OrderStatusBadge status={order.status} />
                            </TableCell>
                            <TableCell className="text-right text-gray-500 text-sm">
                                {new Date(order.createdAt).toLocaleString('ko-KR', {
                                    year: 'numeric',
                                    month: '2-digit',
                                    day: '2-digit',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};
