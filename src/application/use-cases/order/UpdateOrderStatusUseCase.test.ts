import { describe, it, expect, vi, beforeEach } from 'vitest';
import { UpdateOrderStatusUseCase } from './UpdateOrderStatusUseCase';
import { IOrderRepository } from '@/domain/repositories/IOrderRepository';

describe('UpdateOrderStatusUseCase', () => {
    let useCase: UpdateOrderStatusUseCase;
    let mockOrderRepository: IOrderRepository;

    beforeEach(() => {
        mockOrderRepository = {
            updateStatus: vi.fn().mockResolvedValue(undefined),
        } as unknown as IOrderRepository;
        useCase = new UpdateOrderStatusUseCase(mockOrderRepository);
    });

    it('주문 상태를 정상적으로 변경해야 한다', async () => {
        await useCase.execute('1', 'paid');
        expect(mockOrderRepository.updateStatus).toHaveBeenCalledWith('1', 'paid');
    });
});
