'use client';

import { useMemo } from 'react';
import { useLoginViewModel } from '@/presentation/hooks/useLoginViewModel';
import { LoginUseCase } from '@/application/use-cases/LoginUseCase';
import { SupabaseAuthRepository } from '@/infrastructure/repositories/SupabaseAuthRepository';
import { createClient } from '@/infrastructure/config/supabase';
import { Button } from '@/presentation/components/ui/button';
import { Input } from '@/presentation/components/ui/input';
import { Label } from '@/presentation/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { AlertCircle } from 'lucide-react';

export default function LoginPage() {
    // Dependency Injection could be moved to a context or factory
    const loginUseCase = useMemo(() => {
        const supabase = createClient();
        const authRepository = new SupabaseAuthRepository(supabase);
        return new LoginUseCase(authRepository);
    }, []);

    const { email, setEmail, password, setPassword, loading, error, handleLogin } = useLoginViewModel(loginUseCase);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <Card className="w-[350px]">
                <CardHeader>
                    <CardTitle>관리자 로그인</CardTitle>
                    <CardDescription>
                        쇼핑몰 관리자 계정으로 로그인하세요.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={handleLogin}>
                    <CardContent>
                        <div className="grid w-full items-center gap-4">
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="email">이메일</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="admin@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={loading}
                                />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="password">비밀번호</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={loading}
                                />
                            </div>
                            {error && (
                                <div className="flex items-center space-x-2 text-sm text-red-600 bg-red-50 p-2 rounded">
                                    <AlertCircle size={16} />
                                    <span>{error}</span>
                                </div>
                            )}
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                        <Button className="w-full" type="submit" disabled={loading}>
                            {loading ? '로그인 중...' : '로그인'}
                        </Button>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}
