import { IStoreRepository } from '../../domain/repositories/IStoreRepository';
import { StoreSettings } from '../../domain/entities/StoreSettings';

export class UpdateStoreSettingsUseCase {
    constructor(private storeRepository: IStoreRepository) { }

    async execute(settings: StoreSettings): Promise<void> {
        return this.storeRepository.updateSettings(settings);
    }
}
