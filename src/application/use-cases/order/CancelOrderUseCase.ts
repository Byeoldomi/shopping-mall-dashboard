import { IOrderRepository } from '@/domain/repositories/IOrderRepository';

export class CancelOrderUseCase {
    constructor(private orderRepository: IOrderRepository) { }

    async execute(id: string): Promise<void> {
        await this.orderRepository.updateStatus(id, 'cancelled');
    }
}
