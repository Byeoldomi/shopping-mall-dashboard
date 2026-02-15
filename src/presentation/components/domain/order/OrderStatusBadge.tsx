import React from 'react';
import { OrderStatus } from '@/domain/entities/Order';
import { cn } from '@/shared/utils/cn';

interface OrderStatusBadgeProps {
    status: OrderStatus;
}

const statusMap: Record<OrderStatus, { label: string; className: string }> = {
    pending: { label: '결제대기', className: 'bg-yellow-100 text-yellow-800' },
    paid: { label: '결제완료', className: 'bg-blue-100 text-blue-800' },
    preparing: { label: '상품준비중', className: 'bg-orange-100 text-orange-800' },
    shipping: { label: '배송중', className: 'bg-purple-100 text-purple-800' },
    delivered: { label: '배송완료', className: 'bg-green-100 text-green-800' },
    cancelled: { label: '주문취소', className: 'bg-gray-100 text-gray-800' },
};

export const OrderStatusBadge: React.FC<OrderStatusBadgeProps> = ({ status }) => {
    const config = statusMap[status];
    return (
        <span className={cn('px-2.5 py-0.5 rounded-full text-xs font-medium', config.className)}>
            {config.label}
        </span>
    );
};
