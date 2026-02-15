export interface IStorageRepository {
    uploadImage(file: File, path: string): Promise<string>;
}
