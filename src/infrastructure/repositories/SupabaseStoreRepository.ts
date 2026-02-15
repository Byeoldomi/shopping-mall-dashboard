import { createBrowserClient } from '@supabase/ssr';
import { IStoreRepository } from '../../domain/repositories/IStoreRepository';
import { StoreSettings } from '../../domain/entities/StoreSettings';

export class SupabaseStoreRepository implements IStoreRepository {
    private supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    private readonly SETTINGS_KEY = 'general_settings';

    async getSettings(): Promise<StoreSettings> {
        const { data, error } = await this.supabase
            .from('store_settings')
            .select('value')
            .eq('key', this.SETTINGS_KEY)
            .single();

        if (error || !data) {
            // Default settings if not found
            return {
                name: '',
                logoUrl: '',
                currency: 'KRW',
                isTaxIncluded: true,
                lowStockThreshold: 10,
                isEmailNotificationEnabled: true,
                isSlackNotificationEnabled: false,
            };
        }

        return JSON.parse(data.value);
    }

    async updateSettings(settings: StoreSettings): Promise<void> {
        const { error } = await this.supabase
            .from('store_settings')
            .upsert({
                key: this.SETTINGS_KEY,
                value: JSON.stringify(settings),
            });

        if (error) {
            throw new Error(`Failed to update store settings: ${error.message}`);
        }
    }
}
