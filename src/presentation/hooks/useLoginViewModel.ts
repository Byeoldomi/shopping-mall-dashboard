import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoginUseCase } from '../../application/use-cases/LoginUseCase';

export function useLoginViewModel(loginUseCase: LoginUseCase) {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const result = await loginUseCase.execute({ email, password });

            if (result.success) {
                router.push('/dashboard');
            } else {
                setError(result.error || '로그인에 실패했습니다.');
            }
        } catch (err) {
            setError('로그인 중 알 수 없는 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    return {
        email,
        setEmail,
        password,
        setPassword,
        loading,
        error,
        handleLogin,
    };
}
