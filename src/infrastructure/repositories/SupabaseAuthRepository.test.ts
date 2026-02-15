import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SupabaseAuthRepository } from './SupabaseAuthRepository';
import { SupabaseClient } from '@supabase/supabase-js';
import { InvalidCredentialsError, NetworkError } from '../../domain/errors/AuthError';

// Mock Supabase Client
const mockSupabaseClient = {
    auth: {
        signInWithPassword: vi.fn(),
    },
} as unknown as SupabaseClient;

describe('SupabaseAuthRepository', () => {
    let repository: SupabaseAuthRepository;

    beforeEach(() => {
        vi.clearAllMocks();
        repository = new SupabaseAuthRepository(mockSupabaseClient);
    });

    it('should return User entity on successful login', async () => {
        // Arrange
        const email = 'test@example.com';
        const password = 'password';
        const mockUser = {
            id: 'user-123',
            email: email,
            role: 'admin', // assuming metadata has role
            user_metadata: { role: 'admin' },
        };

        vi.mocked(mockSupabaseClient.auth.signInWithPassword).mockResolvedValue({
            data: { user: mockUser } as any,
            error: null,
        });

        // Act
        const result = await repository.login(email, password);

        // Assert
        expect(mockSupabaseClient.auth.signInWithPassword).toHaveBeenCalledWith({ email, password });
        expect(result.id).toBe('user-123');
        expect(result.email).toBe(email);
        expect(result.role).toBe('admin');
    });

    it('should throw InvalidCredentialsError on login failure', async () => {
        // Arrange
        vi.mocked(mockSupabaseClient.auth.signInWithPassword).mockResolvedValue({
            data: { user: null } as any,
            error: { message: 'Invalid login credentials' } as any,
        });

        // Act & Assert
        await expect(repository.login('wrong', 'wrong')).rejects.toThrow(InvalidCredentialsError);
    });

    it('should throw NetworkError on connection error', async () => {
        // Arrange
        vi.mocked(mockSupabaseClient.auth.signInWithPassword).mockResolvedValue({
            data: { user: null } as any,
            error: { message: 'FetchError: request failed' } as any, // Simulate network error message
        });

        // Act & Assert
        await expect(repository.login('test', 'test')).rejects.toThrow(NetworkError);
    });
});
