import { describe, it, expect, vi } from 'vitest';
import { UpdateStoreSettingsUseCase } from '@/application/use-cases/UpdateStoreSettingsUseCase';
import { IStoreRepository } from '../../domain/repositories/IStoreRepository';
import { StoreSettings } from '../../domain/entities/StoreSettings';

describe('UpdateStoreSettingsUseCase', () => {
    it('should update store settings in repository', async () => {
        const updatedSettings: StoreSettings = {
            name: 'Updated Store',
            logoUrl: '/updated-logo.png',
            currency: 'KRW',
            isTaxIncluded: false,
            lowStockThreshold: 5,
            isEmailNotificationEnabled: false,
            isSlackNotificationEnabled: true,
        };

        const mockRepository: IStoreRepository = {
            getSettings: vi.fn(),
            updateSettings: vi.fn().mockResolvedValue(undefined),
        };

        const useCase = new UpdateStoreSettingsUseCase(mockRepository);
        await useCase.execute(updatedSettings);

        expect(mockRepository.updateSettings).toHaveBeenCalledWith(updatedSettings);
        expect(mockRepository.updateSettings).toHaveBeenCalledTimes(1);
    });
});
