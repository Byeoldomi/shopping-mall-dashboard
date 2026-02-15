import { useState, useEffect, useCallback } from 'react';
import { StoreSettings } from '@/domain/entities/StoreSettings';
import { GetStoreSettingsUseCase } from '@/application/use-cases/GetStoreSettingsUseCase';
import { UpdateStoreSettingsUseCase } from '@/application/use-cases/UpdateStoreSettingsUseCase';

export function useSettingsViewModel(
    getStoreSettings: GetStoreSettingsUseCase,
    updateStoreSettings: UpdateStoreSettingsUseCase
) {
    const [settings, setSettings] = useState<StoreSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadSettings = useCallback(async () => {
        try {
            setLoading(true);
            const data = await getStoreSettings.execute();
            setSettings(data);
        } catch (e) {
            setError('설정을 불러오는데 실패했습니다.');
        } finally {
            setLoading(false);
        }
    }, [getStoreSettings]);

    const saveSettings = async (newSettings: StoreSettings) => {
        try {
            setSaving(true);
            await updateStoreSettings.execute(newSettings);
            setSettings(newSettings);
            return true;
        } catch (e) {
            setError('설정을 저장하는데 실패했습니다.');
            return false;
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        loadSettings();
    }, [loadSettings]);

    return {
        settings,
        loading,
        saving,
        error,
        saveSettings,
    };
}
