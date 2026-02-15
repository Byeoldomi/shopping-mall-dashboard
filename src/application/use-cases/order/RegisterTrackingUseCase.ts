import { IOrderRepository } from '@/domain/repositories/IOrderRepository';

export class RegisterTrackingUseCase {
    constructor(private orderRepository: IOrderRepository) { }

    async execute(id: string, courier: string, trackingNumber: string): Promise<void> {
        await this.orderRepository.registerTracking(id, courier, trackingNumber);
    }
}
