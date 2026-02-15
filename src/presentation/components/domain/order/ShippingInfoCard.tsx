import React, { useState } from 'react';
import { ShippingInfo } from '@/domain/entities/Order';
import { Button } from '@/presentation/components/ui/button';
import { Input } from '@/presentation/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/presentation/components/ui/select';

interface ShippingInfoCardProps {
    shipping?: ShippingInfo;
    onRegisterTracking: (courier: string, trackingNumber: string) => Promise<void>;
}

export const ShippingInfoCard: React.FC<ShippingInfoCardProps> = ({ shipping, onRegisterTracking }) => {
    const [courier, setCourier] = useState(shipping?.courier || '');
    const [trackingNumber, setTrackingNumber] = useState(shipping?.trackingNumber || '');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (!courier || !trackingNumber) {
            alert('택배사와 운송장 번호를 입력해주세요.');
            return;
        }
        setIsSubmitting(true);
        try {
            await onRegisterTracking(courier, trackingNumber);
            alert('운송장이 등록되었습니다.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-card p-6 rounded-lg border shadow-sm space-y-4">
            <h3 className="font-semibold text-lg">배송 정보</h3>
            <div className="space-y-4 text-sm">
                <div className="grid grid-cols-1 gap-2">
                    <p><span className="text-muted-foreground">받는 분:</span> {shipping?.receiverName}</p>
                    <p><span className="text-muted-foreground">연락처:</span> {shipping?.receiverContact}</p>
                    <p><span className="text-muted-foreground">주소:</span> {shipping?.address}</p>
                    <p><span className="text-muted-foreground">배송메모:</span> {shipping?.shippingMemo || '없음'}</p>
                </div>

                <div className="pt-4 border-t space-y-3">
                    <h4 className="font-medium text-foreground">운송장 등록</h4>
                    <div className="flex flex-col gap-2">
                        <Select value={courier} onValueChange={setCourier}>
                            <SelectTrigger>
                                <SelectValue placeholder="택배사 선택" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="CJ대한통운">CJ대한통운</SelectItem>
                                <SelectItem value="한진택배">한진택배</SelectItem>
                                <SelectItem value="롯데택배">롯데택배</SelectItem>
                                <SelectItem value="우체국택배">우체국택배</SelectItem>
                            </SelectContent>
                        </Select>
                        <Input
                            placeholder="운송장 번호 입력"
                            value={trackingNumber}
                            onChange={(e) => setTrackingNumber(e.target.value)}
                        />
                        <Button
                            className="w-full"
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? '등록 중...' : '등록'}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
