import { IStoreRepository } from '../../domain/repositories/IStoreRepository';
import { StoreSettings } from '../../domain/entities/StoreSettings';

export class GetStoreSettingsUseCase {
    constructor(private storeRepository: IStoreRepository) { }

    async execute(): Promise<StoreSettings> {
        return this.storeRepository.getSettings();
    }
}
