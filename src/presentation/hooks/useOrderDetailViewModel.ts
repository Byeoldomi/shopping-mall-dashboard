import { useState, useCallback, useEffect } from 'react';
import { Order } from '@/domain/entities/Order';
import { GetOrderByIdUseCase } from '@/application/use-cases/order/GetOrderByIdUseCase';
import { UpdateOrderStatusUseCase } from '@/application/use-cases/order/UpdateOrderStatusUseCase';
import { RegisterTrackingUseCase } from '@/application/use-cases/order/RegisterTrackingUseCase';
import { CancelOrderUseCase } from '@/application/use-cases/order/CancelOrderUseCase';
import { SupabaseOrderRepository } from '@/infrastructure/repositories/SupabaseOrderRepository';

export const useOrderDetailViewModel = (orderId: string) => {
    const [order, setOrder] = useState<Order | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Dependencies (normally injected, but using direct instantiation for simplicity in this project)
    const orderRepository = new SupabaseOrderRepository();
    const getOrderById = new GetOrderByIdUseCase(orderRepository);
    const updateOrderStatus = new UpdateOrderStatusUseCase(orderRepository);
    const registerTracking = new RegisterTrackingUseCase(orderRepository);
    const cancelOrder = new CancelOrderUseCase(orderRepository);

    const fetchOrder = useCallback(async () => {
        setIsLoading(true);
        try {
            const data = await getOrderById.execute(orderId);
            setOrder(data);
        } catch (err) {
            setError('주문 정보를 불러오는 중 오류가 발생했습니다.');
        } finally {
            setIsLoading(false);
        }
    }, [orderId]);

    useEffect(() => {
        fetchOrder();
    }, [fetchOrder]);

    const handleUpdateStatus = async (status: any) => {
        try {
            await updateOrderStatus.execute(orderId, status);
            await fetchOrder();
        } catch (err) {
            alert('상태 변경에 실패했습니다.');
        }
    };

    const handleRegisterTracking = async (courier: string, trackingNumber: string) => {
        try {
            await registerTracking.execute(orderId, courier, trackingNumber);
            await fetchOrder();
        } catch (err) {
            alert('운송장 등록에 실패했습니다.');
        }
    };

    const handleCancelOrder = async () => {
        if (confirm('정말로 이 주문을 취소하시겠습니까?')) {
            try {
                await cancelOrder.execute(orderId);
                await fetchOrder();
            } catch (err) {
                alert('주문 취소에 실패했습니다.');
            }
        }
    };

    return {
        order,
        isLoading,
        error,
        handleUpdateStatus,
        handleRegisterTracking,
        handleCancelOrder,
        refresh: fetchOrder
    };
};
