import { IOrderRepository } from '@/domain/repositories/IOrderRepository';
import { OrderStatus } from '@/domain/entities/Order';

export class UpdateOrderStatusUseCase {
    constructor(private orderRepository: IOrderRepository) { }

    async execute(id: string, status: OrderStatus): Promise<void> {
        await this.orderRepository.updateStatus(id, status);
    }
}
