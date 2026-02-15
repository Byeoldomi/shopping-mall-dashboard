import { IStorageRepository } from '@/domain/repositories/IStorageRepository';

export class UploadImageUseCase {
    constructor(private storageRepository: IStorageRepository) { }

    async execute(file: File): Promise<string> {
        // Generate a unique path for the file
        // e.g., timestamp_random_filename.ext
        const timestamp = Date.now();
        const cleanFileName = file.name.replace(/[^a-zA-Z0-9.]/g, '_');
        const path = `${timestamp}_${cleanFileName}`;

        return await this.storageRepository.uploadImage(file, path);
    }
}
