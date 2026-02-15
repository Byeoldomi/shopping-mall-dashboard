import { IOrderRepository, OrderFilters } from '../../../domain/repositories/IOrderRepository';
import { OrderListResponseDto } from '../../dtos/OrderDto';

export class GetOrderListUseCase {
    constructor(private readonly orderRepository: IOrderRepository) { }

    async execute(filters: OrderFilters): Promise<OrderListResponseDto> {
        const [orders, counts] = await Promise.all([
            this.orderRepository.findAll(filters),
            this.orderRepository.countByStatus(),
        ]);

        // 오늘 처리해야 할 주문: 결제완료(paid) 상태인 주문의 총 합계로 가정 (요구사항에 맞춤)
        const totalTodayCount = counts.paid || 0;

        return {
            orders,
            counts,
            totalTodayCount,
        };
    }
}
