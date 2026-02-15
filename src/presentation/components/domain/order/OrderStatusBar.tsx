import React from 'react';
import { OrderStatus } from '@/domain/entities/Order';
import { cn } from '@/shared/utils/cn';

interface OrderStatusBarProps {
    activeStatus: OrderStatus | 'all';
    counts: Record<OrderStatus | 'all', number>;
    onStatusChange: (status: OrderStatus | 'all') => void;
}

const tabs: { key: OrderStatus | 'all'; label: string }[] = [
    { key: 'all', label: '전체' },
    { key: 'pending', label: '결제대기' },
    { key: 'paid', label: '결제완료' },
    { key: 'shipping', label: '배송중' },
    { key: 'delivered', label: '배송완료' },
];

export const OrderStatusBar: React.FC<OrderStatusBarProps> = ({ activeStatus, counts, onStatusChange }) => {
    return (
        <div className="flex border-b border-gray-200">
            {tabs.map((tab) => (
                <button
                    key={tab.key}
                    onClick={() => onStatusChange(tab.key)}
                    className={cn(
                        'px-4 py-3 text-sm font-medium border-b-2 transition-colors',
                        activeStatus === tab.key
                            ? 'border-blue-600 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    )}
                >
                    {tab.label}
                    {tab.key !== 'all' && (
                        <span className="ml-1.5 text-xs font-normal opacity-70">
                            ({counts[tab.key]})
                        </span>
                    )}
                </button>
            ))}
        </div>
    );
};
