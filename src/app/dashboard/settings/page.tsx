"use client"

import { useMemo } from 'react';
import { Sidebar } from '@/presentation/components/layout/Sidebar';
import { SettingsForm } from '@/presentation/components/domain/settings/SettingsForm';
import { useSettingsViewModel } from '@/presentation/hooks/useSettingsViewModel';
import { GetStoreSettingsUseCase } from '@/application/use-cases/GetStoreSettingsUseCase';
import { UpdateStoreSettingsUseCase } from '@/application/use-cases/UpdateStoreSettingsUseCase';
import { SupabaseStoreRepository } from '@/infrastructure/repositories/SupabaseStoreRepository';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
    // Dependency Injection
    const { getUseCase, updateUseCase } = useMemo(() => {
        const repository = new SupabaseStoreRepository();
        return {
            getUseCase: new GetStoreSettingsUseCase(repository),
            updateUseCase: new UpdateStoreSettingsUseCase(repository)
        };
    }, []);

    const { settings, loading, saving, error, saveSettings } = useSettingsViewModel(getUseCase, updateUseCase);

    if (loading) {
        return (
            <div className="flex min-h-screen bg-gray-50">
                <Sidebar />
                <main className="flex-1 p-8 flex items-center justify-center">
                    <div className="animate-pulse text-gray-400">설정을 불러오는 중...</div>
                </main>
            </div>
        );
    }

    if (error && !settings) {
        return (
            <div className="flex min-h-screen bg-gray-50">
                <Sidebar />
                <main className="flex-1 p-8 flex items-center justify-center">
                    <div className="text-red-500 font-bold">{error}</div>
                </main>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <main className="flex-1 p-8 overflow-y-auto">
                <header className="max-w-5xl mx-auto mb-8">
                    <nav className="flex items-center text-sm text-gray-500 mb-4">
                        <span className="hover:text-gray-900 cursor-pointer">대시보드</span>
                        <span className="mx-2">/</span>
                        <span className="text-gray-900 font-medium">설정</span>
                    </nav>
                </header>

                {settings && (
                    <SettingsForm
                        initialSettings={settings}
                        onSave={saveSettings}
                        isSaving={saving}
                    />
                )}
            </main>
        </div>
    );
}
