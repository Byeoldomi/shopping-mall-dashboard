'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/presentation/components/ui/table';
import { Badge } from '@/presentation/components/ui/badge';
import { Order, OrderStatus } from '@/domain/entities/Order';

interface CustomerOrderHistoryProps {
    orders: Order[];
}

export function CustomerOrderHistory({ orders }: CustomerOrderHistoryProps) {
    const getStatusBadge = (status: OrderStatus) => {
        const variants: Record<OrderStatus, { label: string; variant: "default" | "secondary" | "destructive" | "outline" }> = {
            pending: { label: '대기', variant: 'secondary' },
            paid: { label: '결제완료', variant: 'default' },
            preparing: { label: '준비중', variant: 'outline' },
            shipping: { label: '배송중', variant: 'outline' },
            delivered: { label: '배송완료', variant: 'default' },
            cancelled: { label: '취소됨', variant: 'destructive' }
        };

        const { label, variant } = variants[status];
        return <Badge variant={variant}>{label}</Badge>;
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg font-bold">주문 히스토리</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>주문번호</TableHead>
                            <TableHead>상품 요약</TableHead>
                            <TableHead className="text-right">금액</TableHead>
                            <TableHead className="text-center">상태</TableHead>
                            <TableHead className="text-right">날짜</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                                    주문 내역이 없습니다.
                                </TableCell>
                            </TableRow>
                        ) : (
                            orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="font-medium">{order.orderNumber}</TableCell>
                                    <TableCell className="max-w-[200px] truncate">{order.productName}</TableCell>
                                    <TableCell className="text-right">₩{order.amount.toLocaleString()}</TableCell>
                                    <TableCell className="text-center">{getStatusBadge(order.status)}</TableCell>
                                    <TableCell className="text-right">{new Date(order.createdAt).toLocaleDateString('ko-KR')}</TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
