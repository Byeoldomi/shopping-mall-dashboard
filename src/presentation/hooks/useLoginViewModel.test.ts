import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useLoginViewModel } from './useLoginViewModel';
import { LoginUseCase } from '../../application/use-cases/LoginUseCase';

// Mock LoginUseCase
const mockLoginUseCase = {
    execute: vi.fn(),
} as unknown as LoginUseCase;

// Mock Router
const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
    useRouter: () => ({
        push: mockPush,
    }),
}));

describe('useLoginViewModel', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should initialize with default states', () => {
        const { result } = renderHook(() => useLoginViewModel(mockLoginUseCase));

        expect(result.current.email).toBe('');
        expect(result.current.password).toBe('');
        expect(result.current.loading).toBe(false);
        expect(result.current.error).toBeNull();
    });

    it('should update email and password', () => {
        const { result } = renderHook(() => useLoginViewModel(mockLoginUseCase));

        act(() => {
            result.current.setEmail('test@example.com');
            result.current.setPassword('password');
        });

        expect(result.current.email).toBe('test@example.com');
        expect(result.current.password).toBe('password');
    });

    it('should call loginUseCase and redirect on success', async () => {
        vi.mocked(mockLoginUseCase.execute).mockResolvedValue({
            success: true,
            user: { id: '1', email: 'test@example.com', role: 'admin' },
        });

        const { result } = renderHook(() => useLoginViewModel(mockLoginUseCase));

        await act(async () => {
            await result.current.handleLogin({ preventDefault: vi.fn() } as any);
        });

        expect(mockLoginUseCase.execute).toHaveBeenCalledWith({
            email: result.current.email,
            password: result.current.password,
        });
        expect(mockPush).toHaveBeenCalledWith('/dashboard');
        expect(result.current.error).toBeNull();
    });

    it('should set error on failure', async () => {
        vi.mocked(mockLoginUseCase.execute).mockResolvedValue({
            success: false,
            error: 'Login failed',
        });

        const { result } = renderHook(() => useLoginViewModel(mockLoginUseCase));

        await act(async () => {
            await result.current.handleLogin({ preventDefault: vi.fn() } as any);
        });

        expect(mockPush).not.toHaveBeenCalled();
        expect(result.current.error).toBe('Login failed');
    });
});
