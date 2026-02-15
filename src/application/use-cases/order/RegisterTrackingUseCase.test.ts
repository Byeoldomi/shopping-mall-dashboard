import { describe, it, expect, vi, beforeEach } from 'vitest';
import { RegisterTrackingUseCase } from './RegisterTrackingUseCase';
import { IOrderRepository } from '@/domain/repositories/IOrderRepository';

describe('RegisterTrackingUseCase', () => {
    let useCase: RegisterTrackingUseCase;
    let mockOrderRepository: IOrderRepository;

    beforeEach(() => {
        mockOrderRepository = {
            registerTracking: vi.fn().mockResolvedValue(undefined),
        } as unknown as IOrderRepository;
        useCase = new RegisterTrackingUseCase(mockOrderRepository);
    });

    it('운송장 정보를 정상적으로 등록해야 한다', async () => {
        await useCase.execute('1', 'CJ대한통운', '123456789');
        expect(mockOrderRepository.registerTracking).toHaveBeenCalledWith('1', 'CJ대한통운', '123456789');
    });
});
