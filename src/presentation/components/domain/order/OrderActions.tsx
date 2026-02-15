import React, { useState } from 'react';
import { OrderStatus } from '@/domain/entities/Order';
import { Button } from '@/presentation/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/presentation/components/ui/select';

interface OrderActionsProps {
    status: OrderStatus;
    onUpdateStatus: (status: OrderStatus) => Promise<void>;
    onCancel: () => Promise<void>;
}

export const OrderActions: React.FC<OrderActionsProps> = ({ status, onUpdateStatus, onCancel }) => {
    const [selectedStatus, setSelectedStatus] = useState<OrderStatus>(status);
    const [isUpdating, setIsUpdating] = useState(false);

    const handleSave = async () => {
        setIsUpdating(true);
        try {
            await onUpdateStatus(selectedStatus);
            alert('주문 상태가 변경되었습니다.');
        } finally {
            setIsUpdating(false);
        }
    };

    return (
        <div className="flex items-center justify-between p-6 bg-card rounded-lg border shadow-sm">
            <Button variant="destructive" onClick={onCancel} disabled={status === 'cancelled'}>
                주문 취소
            </Button>

            <div className="flex items-center gap-2">
                <Select value={selectedStatus} onValueChange={(val) => setSelectedStatus(val as OrderStatus)}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="상태 변경" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="pending">결제대기</SelectItem>
                        <SelectItem value="paid">결제완료</SelectItem>
                        <SelectItem value="preparing">상품준비</SelectItem>
                        <SelectItem value="shipping">배송중</SelectItem>
                        <SelectItem value="delivered">배송완료</SelectItem>
                    </SelectContent>
                </Select>
                <Button onClick={handleSave} disabled={isUpdating}>
                    {isUpdating ? '저장 중...' : '저장'}
                </Button>
            </div>
        </div>
    );
};
