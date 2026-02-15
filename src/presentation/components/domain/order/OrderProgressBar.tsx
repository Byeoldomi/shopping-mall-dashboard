import React from 'react';
import { OrderStatus } from '@/domain/entities/Order';
import { cn } from '@/shared/utils/cn'; // Assuming this utility exists

const STAGES: { key: OrderStatus; label: string }[] = [
    { key: 'pending', label: '결제대기' },
    { key: 'paid', label: '결제완료' },
    { key: 'preparing', label: '상품준비' },
    { key: 'shipping', label: '배송중' },
    { key: 'delivered', label: '배송완료' },
];

interface OrderProgressBarProps {
    status: OrderStatus;
}

export const OrderProgressBar: React.FC<OrderProgressBarProps> = ({ status }) => {
    // Determine current index (note: 'cancelled' is not in the bar)
    const currentIndex = STAGES.findIndex(s => s.key === status);

    return (
        <div className="bg-card p-8 rounded-lg border shadow-sm">
            <div className="relative flex justify-between">
                {/* Background Line */}
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2 z-0" />

                {/* Active Line */}
                <div
                    className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 z-0 transition-all duration-500"
                    style={{ width: `${currentIndex >= 0 ? (currentIndex / (STAGES.length - 1)) * 100 : 0}%` }}
                />

                {STAGES.map((stage, index) => {
                    const isActive = index <= currentIndex;
                    return (
                        <div key={stage.key} className="relative z-10 flex flex-col items-center gap-2">
                            <div className={cn(
                                "w-4 h-4 rounded-full border-2 bg-background transition-colors duration-300",
                                isActive ? "border-primary bg-primary" : "border-muted"
                            )} />
                            <span className={cn(
                                "text-xs font-medium",
                                isActive ? "text-foreground" : "text-muted-foreground"
                            )}>
                                {stage.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
