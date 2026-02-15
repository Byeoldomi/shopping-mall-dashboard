import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CancelOrderUseCase } from './CancelOrderUseCase';
import { IOrderRepository } from '@/domain/repositories/IOrderRepository';

describe('CancelOrderUseCase', () => {
    let useCase: CancelOrderUseCase;
    let mockOrderRepository: IOrderRepository;

    beforeEach(() => {
        mockOrderRepository = {
            updateStatus: vi.fn().mockResolvedValue(undefined),
        } as unknown as IOrderRepository;
        useCase = new CancelOrderUseCase(mockOrderRepository);
    });

    it('주문을 취소 상태로 변경해야 한다', async () => {
        await useCase.execute('1');
        expect(mockOrderRepository.updateStatus).toHaveBeenCalledWith('1', 'cancelled');
    });
});
