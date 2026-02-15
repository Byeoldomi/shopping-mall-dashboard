import React from 'react';
import { OrderItem } from '@/domain/entities/Order';
import Image from 'next/image';

interface OrderItemListProps {
    items: OrderItem[];
    amount: number;
}

export const OrderItemList: React.FC<OrderItemListProps> = ({ items, amount }) => {
    return (
        <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
            <div className="p-6 border-b">
                <h3 className="font-semibold text-lg">주문 상품</h3>
            </div>
            <div className="divide-y">
                {items.length === 0 ? (
                    <div className="p-12 text-center text-muted-foreground">주문 상품 정보가 없습니다.</div>
                ) : (
                    items.map((item) => (
                        <div key={item.id} className="p-6 flex items-center gap-4">
                            <div className="relative w-16 h-16 rounded overflow-hidden border bg-muted">
                                <img src={item.productImage} alt={item.productName} className="object-cover w-full h-full" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-medium">{item.productName}</h4>
                                <p className="text-sm text-muted-foreground">{item.unitPrice.toLocaleString()}원 / {item.quantity}개</p>
                            </div>
                            <div className="text-right">
                                <p className="font-semibold">{item.subtotal.toLocaleString()}원</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
            <div className="bg-muted/30 p-6 space-y-2 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">상품합계</span>
                    <span>{items.reduce((acc, item) => acc + item.subtotal, 0).toLocaleString()}원</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">배송비</span>
                    <span>0원</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
                    <span>총 결제금액</span>
                    <span className="text-primary">{amount.toLocaleString()}원</span>
                </div>
            </div>
        </div>
    );
};
