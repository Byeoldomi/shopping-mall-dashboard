import { LoginInputDto, LoginOutputDto } from '../dtos/LoginDto';
import { IAuthRepository } from '../../domain/repositories/IAuthRepository';
import { AuthError, NetworkError } from '../../domain/errors/AuthError';

export class LoginUseCase {
    constructor(private authRepository: IAuthRepository) { }

    async execute(input: LoginInputDto): Promise<LoginOutputDto> {
        try {
            if (!input.email || !input.password) {
                return {
                    success: false,
                    error: '이메일과 비밀번호를 입력해주세요',
                };
            }

            const user = await this.authRepository.login(input.email, input.password);

            return {
                success: true,
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role,
                },
            };
        } catch (error) {
            if (error instanceof NetworkError) {
                return {
                    success: false,
                    error: '서버에 연결할 수 없습니다. 다시 시도해주세요',
                };
            }

            if (error instanceof AuthError) {
                return {
                    success: false,
                    error: error.message,
                };
            }

            return {
                success: false,
                error: '로그인 중 알 수 없는 오류가 발생했습니다.',
            };
        }
    }
}
