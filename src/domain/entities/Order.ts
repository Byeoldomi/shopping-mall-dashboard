export type OrderStatus = 'pending' | 'paid' | 'preparing' | 'shipping' | 'delivered' | 'cancelled';

export interface OrderItem {
    id: string;
    productId: string;
    productName: string;
    productImage: string;
    unitPrice: number;
    quantity: number;
    subtotal: number;
}

export interface CustomerInfo {
    name: string;
    contact: string;
    email: string;
}

export interface ShippingInfo {
    receiverName: string;
    receiverContact: string;
    address: string;
    shippingMemo?: string;
    courier?: string;
    trackingNumber?: string;
}

export interface Order {
    id: string;
    orderNumber: string;
    customerName: string;
    productName: string; // List summary (e.g., "Item A and 2 others")
    amount: number;
    status: OrderStatus;
    createdAt: string;
    paidAt?: string;
    items?: OrderItem[];
    customer?: CustomerInfo;
    shipping?: ShippingInfo;
}
