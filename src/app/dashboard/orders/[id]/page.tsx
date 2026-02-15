'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useOrderDetailViewModel } from '@/presentation/hooks/useOrderDetailViewModel';
import { Button } from '@/presentation/components/ui/button';
import { ChevronLeft, ChevronRight, List } from 'lucide-react';
import {
    OrderProgressBar,
    OrderInfoCard,
    OrderItemList,
    ShippingInfoCard,
    OrderActions
} from '@/presentation/components/domain/order';
import { Sidebar } from '@/presentation/components/layout/Sidebar';

export default function OrderDetailPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id as string;
    const { order, isLoading, error, handleUpdateStatus, handleRegisterTracking, handleCancelOrder } = useOrderDetailViewModel(id);

    if (isLoading) return <div className="p-8">로딩 중...</div>;
    if (error || !order) return <div className="p-8 text-destructive">{error || '주문을 찾을 수 없습니다.'}</div>;

    return (
        <div className="flex min-h-screen bg-muted/30">
            <Sidebar />
            <main className="flex-1 p-8">
                <div className="max-w-6xl mx-auto space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-bold">주문 #{order.orderNumber}</h1>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => router.back()}>
                                <ChevronLeft className="w-4 h-4 mr-1" /> 이전
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => router.push('/dashboard/orders')}>
                                <List className="w-4 h-4 mr-1" /> 목록
                            </Button>
                            <Button variant="outline" size="sm">
                                다음 <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <OrderProgressBar status={order.status} />

                    {/* Two-column layout for Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <OrderInfoCard order={order} />
                        {/* Customer Info added to OrderInfoCard or separate? Design says separate. */}
                        <div className="card-placeholder" />
                    </div>

                    {/* Using a more organized layout based on design */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2 space-y-6">
                            <OrderInfoCard order={order} />
                            <OrderItemList items={order.items || []} amount={order.amount} />
                        </div>
                        <div className="space-y-6">
                            <div className="bg-card p-6 rounded-lg border shadow-sm">
                                <h3 className="font-semibold mb-4">고객 정보</h3>
                                <div className="space-y-2 text-sm text-muted-foreground">
                                    <p><span className="text-foreground font-medium">이름:</span> {order.customer?.name}</p>
                                    <p><span className="text-foreground font-medium">연락처:</span> {order.customer?.contact}</p>
                                    <p><span className="text-foreground font-medium">이메일:</span> {order.customer?.email}</p>
                                </div>
                            </div>
                            <ShippingInfoCard
                                shipping={order.shipping}
                                onRegisterTracking={handleRegisterTracking}
                            />
                        </div>
                    </div>

                    {/* Bottom Actions */}
                    <OrderActions
                        status={order.status}
                        onUpdateStatus={handleUpdateStatus}
                        onCancel={handleCancelOrder}
                    />
                </div>
            </main>
        </div>
    );
}
