import { describe, it, expect, vi, beforeEach } from 'vitest';
import { LoginUseCase } from './LoginUseCase';
import { IAuthRepository } from '../../domain/repositories/IAuthRepository';
import { User } from '../../domain/entities/User';
import { InvalidCredentialsError, NetworkError } from '../../domain/errors/AuthError';

// Mock Repository
const mockAuthRepository = {
    login: vi.fn(),
} as unknown as IAuthRepository;

describe('LoginUseCase', () => {
    let loginUseCase: LoginUseCase;

    beforeEach(() => {
        vi.clearAllMocks();
        loginUseCase = new LoginUseCase(mockAuthRepository);
    });

    it('should return success result when login is successful', async () => {
        // Arrange
        const email = 'test@example.com';
        const password = 'password123';
        const user = new User('1', email, 'admin');

        vi.mocked(mockAuthRepository.login).mockResolvedValue(user);

        // Act
        const result = await loginUseCase.execute({ email, password });

        // Assert
        expect(mockAuthRepository.login).toHaveBeenCalledWith(email, password);
        expect(result.success).toBe(true);
        expect(result.user).toEqual({ id: '1', email, role: 'admin' });
        expect(result.error).toBeUndefined();
    });

    it('should return error result when credentials are invalid', async () => {
        // Arrange
        vi.mocked(mockAuthRepository.login).mockRejectedValue(new InvalidCredentialsError());

        // Act
        const result = await loginUseCase.execute({ email: 'wrong@example.com', password: 'wrong' });

        // Assert
        expect(result.success).toBe(false);
        expect(result.error).toBe('이메일 또는 비밀번호가 올바르지 않습니다');
    });

    it('should return network error message when network fails', async () => {
        // Arrange
        vi.mocked(mockAuthRepository.login).mockRejectedValue(new NetworkError());

        // Act
        const result = await loginUseCase.execute({ email: 'test@example.com', password: 'pass' });

        // Assert
        expect(result.success).toBe(false);
        expect(result.error).toBe('서버에 연결할 수 없습니다. 다시 시도해주세요');
    });

    it('should return default error message for unknown errors', async () => {
        // Arrange
        vi.mocked(mockAuthRepository.login).mockRejectedValue(new Error('Unknown'));

        // Act
        const result = await loginUseCase.execute({ email: 'test@example.com', password: 'pass' });

        // Assert
        expect(result.success).toBe(false);
        expect(result.error).toBe('로그인 중 알 수 없는 오류가 발생했습니다.');
    });
});
