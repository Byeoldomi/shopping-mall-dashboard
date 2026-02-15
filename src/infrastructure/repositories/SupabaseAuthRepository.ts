import { SupabaseClient } from '@supabase/supabase-js';
import { IAuthRepository } from '../../domain/repositories/IAuthRepository';
import { User } from '../../domain/entities/User';
import { AuthError, InvalidCredentialsError, NetworkError } from '../../domain/errors/AuthError';

export class SupabaseAuthRepository implements IAuthRepository {
    constructor(private supabase: SupabaseClient) { }

    async login(email: string, password: string): Promise<User> {
        try {
            const { data, error } = await this.supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                if (error.message.includes('Invalid login credentials') || error.message.includes('Invalid email or password')) {
                    throw new InvalidCredentialsError();
                }
                if (error.message.includes('FetchError') || error.message.includes('Network request failed')) {
                    throw new NetworkError();
                }
                throw new AuthError(error.message);
            }

            if (!data.user) {
                throw new AuthError('User data not found');
            }

            // Map Supabase User to Domain User
            return new User(
                data.user.id,
                data.user.email!,
                data.user.user_metadata?.role || 'user' // Default to 'user' if role not present
            );
        } catch (error) {
            if (error instanceof AuthError) {
                throw error;
            }
            // Rethrow unexpected errors as AuthError or handle them
            throw new AuthError('An unexpected error occurred during login');
        }
    }
}
