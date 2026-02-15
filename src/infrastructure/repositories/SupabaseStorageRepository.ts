import { createBrowserClient } from '@supabase/ssr';
import { IStorageRepository } from '@/domain/repositories/IStorageRepository';

export class SupabaseStorageRepository implements IStorageRepository {
    private supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    private bucketName = 'products';

    async uploadImage(file: File, path: string): Promise<string> {
        const { data, error } = await this.supabase.storage
            .from(this.bucketName)
            .upload(path, file, {
                upsert: true,
            });

        if (error) {
            throw new Error(`Image upload failed: ${error.message}`);
        }

        const { data: publicUrlData } = this.supabase.storage
            .from(this.bucketName)
            .getPublicUrl(data.path);

        return publicUrlData.publicUrl;
    }
}
