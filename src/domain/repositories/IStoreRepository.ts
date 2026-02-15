import { StoreSettings } from '../entities/StoreSettings';

export interface IStoreRepository {
    getSettings(): Promise<StoreSettings>;
    updateSettings(settings: StoreSettings): Promise<void>;
}
