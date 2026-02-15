import { describe, it, expect } from 'vitest';
import { StoreSettings } from './StoreSettings';

describe('StoreSettings Entity', () => {
    it('should create a valid StoreSettings object', () => {
        const settings: StoreSettings = {
            name: 'My Store',
            logoUrl: '/logo.png',
            currency: 'KRW',
            isTaxIncluded: true,
            lowStockThreshold: 10,
            isEmailNotificationEnabled: true,
            isSlackNotificationEnabled: false,
        };

        expect(settings.name).toBe('My Store');
        expect(settings.currency).toBe('KRW');
        expect(settings.lowStockThreshold).toBe(10);
    });
});
