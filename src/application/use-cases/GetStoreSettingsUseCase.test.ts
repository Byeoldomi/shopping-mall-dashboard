import { describe, it, expect, vi } from 'vitest';
import { GetStoreSettingsUseCase } from './GetStoreSettingsUseCase';
import { IStoreRepository } from '../../domain/repositories/IStoreRepository';
import { StoreSettings } from '../../domain/entities/StoreSettings';

describe('GetStoreSettingsUseCase', () => {
    it('should return store settings from repository', async () => {
        const mockSettings: StoreSettings = {
            name: 'Test Store',
            logoUrl: '/test-logo.png',
            currency: 'KRW',
            isTaxIncluded: true,
            lowStockThreshold: 10,
            isEmailNotificationEnabled: true,
            isSlackNotificationEnabled: false,
        };

        const mockRepository: IStoreRepository = {
            getSettings: vi.fn().mockResolvedValue(mockSettings),
            updateSettings: vi.fn(),
        };

        const useCase = new GetStoreSettingsUseCase(mockRepository);
        const result = await useCase.execute();

        expect(result).toEqual(mockSettings);
        expect(mockRepository.getSettings).toHaveBeenCalledTimes(1);
    });
});
