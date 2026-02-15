import React from 'react';
import { Order } from '@/domain/entities/Order';
import { formatDate } from '@/shared/utils/format'; // Assuming this utility exists

interface OrderInfoCardProps {
    order: Order;
}

export const OrderInfoCard: React.FC<OrderInfoCardProps> = ({ order }) => {
    return (
        <div className="bg-card p-6 rounded-lg border shadow-sm">
            <h3 className="font-semibold mb-4 text-lg">주문 정보</h3>
            <div className="grid grid-cols-2 gap-y-4 text-sm">
                <div className="text-muted-foreground">주문번호</div>
                <div className="font-medium">{order.orderNumber}</div>

                <div className="text-muted-foreground">주문일시</div>
                <div className="font-medium text-foreground">{order.createdAt}</div>

                <div className="text-muted-foreground">결제일시</div>
                <div className="font-medium text-foreground">{order.paidAt || '-'}</div>

                <div className="text-muted-foreground">결제수단</div>
                <div className="font-medium text-foreground">신용카드 (무통장/간편결제 등)</div>

                <div className="text-muted-foreground">총 결제금액</div>
                <div className="font-bold text-primary">{order.amount.toLocaleString()}원</div>
            </div>
        </div>
    );
};
