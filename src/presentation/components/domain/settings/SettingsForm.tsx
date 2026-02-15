"use client"

import React, { useState, useEffect } from 'react';
import { StoreSettings } from '@/domain/entities/StoreSettings';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/presentation/components/ui/card';
import { Input } from '@/presentation/components/ui/input';
import { Label } from '@/presentation/components/ui/label';
import { Button } from '@/presentation/components/ui/button';
import { Switch } from '@/presentation/components/ui/switch';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/presentation/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/presentation/components/ui/select';
import { Camera, Bell, Slack, Save, AlertCircle } from 'lucide-react';
import { z } from 'zod';

const settingsSchema = z.object({
    name: z.string().min(1, '스토어명을 입력해주세요.'),
    logoUrl: z.string(),
    currency: z.string(),
    isTaxIncluded: z.boolean(),
    lowStockThreshold: z.number().min(0, '0 이상의 숫자를 입력해주세요.'),
    isEmailNotificationEnabled: z.boolean(),
    isSlackNotificationEnabled: z.boolean(),
});

interface SettingsFormProps {
    initialSettings: StoreSettings;
    onSave: (settings: StoreSettings) => Promise<boolean>;
    isSaving: boolean;
}

export function SettingsForm({ initialSettings, onSave, isSaving }: SettingsFormProps) {
    const [formData, setFormData] = useState<StoreSettings>(initialSettings);
    const [errors, setErrors] = useState<Partial<Record<keyof StoreSettings, string>>>({});

    const handleChange = (key: keyof StoreSettings, value: any) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        const result = settingsSchema.safeParse(formData);
        if (!result.success) {
            const fieldErrors: Partial<Record<keyof StoreSettings, string>> = {};
            result.error.issues.forEach((err: z.ZodIssue) => {
                if (err.path[0]) fieldErrors[err.path[0] as keyof StoreSettings] = err.message;
            });
            setErrors(fieldErrors);
            return;
        }

        setErrors({});
        const success = await onSave(formData);
        if (success) {
            alert('설정이 저장되었습니다.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">설정</h2>
                    <p className="text-gray-500 text-sm">스토어의 기본 정보와 시스템 설정을 관리합니다.</p>
                </div>
                <Button type="submit" disabled={isSaving}>
                    <Save className="w-4 h-4 mr-2" />
                    {isSaving ? '저장 중...' : '저장'}
                </Button>
            </div>

            <Tabs defaultValue="store" className="w-full">
                <TabsList className="bg-transparent border-b rounded-none w-full justify-start h-auto p-0 mb-6 gap-8">
                    <TabsTrigger value="store" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-1 pb-4 bg-transparent shadow-none font-semibold">스토어 정보</TabsTrigger>
                    <TabsTrigger value="notifications" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-1 pb-4 bg-transparent shadow-none font-semibold">알림 설정</TabsTrigger>
                    <TabsTrigger value="team" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-1 pb-4 bg-transparent shadow-none font-semibold">팀 관리</TabsTrigger>
                    <TabsTrigger value="payment" className="data-[state=active]:border-blue-600 data-[state=active]:text-blue-600 border-b-2 border-transparent rounded-none px-1 pb-4 bg-transparent shadow-none font-semibold">결제</TabsTrigger>
                </TabsList>

                <TabsContent value="store" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">스토어 기본 정보</CardTitle>
                            <CardDescription>스토어의 이름과 로고 등 기본 인터페이스를 설정합니다.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="storeName">스토어명</Label>
                                <Input
                                    id="storeName"
                                    value={formData.name}
                                    onChange={(e) => handleChange('name', e.target.value)}
                                    placeholder="스토어 이름을 입력하세요"
                                />
                                {errors.name && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.name}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label>로고 업로드</Label>
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                                        {formData.logoUrl ? (
                                            <img src={formData.logoUrl} alt="Logo Preview" className="w-full h-full object-contain" />
                                        ) : (
                                            <Camera className="text-gray-400 w-8 h-8" />
                                        )}
                                    </div>
                                    <Button variant="outline" size="sm" type="button">변경</Button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label>통화</Label>
                                    <Select
                                        value={formData.currency}
                                        onValueChange={(val) => handleChange('currency', val)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="통화 선택" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="KRW">KRW - 대한민국 원</SelectItem>
                                            <SelectItem value="USD">USD - 미국 달러</SelectItem>
                                            <SelectItem value="JPY">JPY - 일본 엔</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div className="space-y-0.5">
                                        <Label>세금 포함 가격</Label>
                                        <p className="text-xs text-gray-500">모든 상품 가격에 부가세가 포함되어 표시됩니다.</p>
                                    </div>
                                    <Switch
                                        checked={formData.isTaxIncluded}
                                        onCheckedChange={(val) => handleChange('isTaxIncluded', val)}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">재고 알림 설정</CardTitle>
                            <CardDescription>상품 재고가 부족할 때 관리자에게 알림을 보냅니다.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="threshold">재고 부족 기준</Label>
                                <Input
                                    id="threshold"
                                    type="number"
                                    value={formData.lowStockThreshold}
                                    onChange={(e) => handleChange('lowStockThreshold', parseInt(e.target.value) || 0)}
                                    className="max-w-[120px]"
                                />
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-2 border-b last:border-0">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-50 text-blue-600 rounded-full">
                                            <Bell className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">이메일 알림</p>
                                            <p className="text-xs text-gray-500">지정한 기준 이하로 재고가 떨어지면 이메일을 발송합니다.</p>
                                        </div>
                                    </div>
                                    <Switch
                                        checked={formData.isEmailNotificationEnabled}
                                        onCheckedChange={(val) => handleChange('isEmailNotificationEnabled', val)}
                                    />
                                </div>

                                <div className="flex items-center justify-between py-2 border-b last:border-0">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-slate-100 text-slate-900 rounded-full">
                                            <Slack className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">슬랙 알림</p>
                                            <p className="text-xs text-gray-500">슬랙 워크스페이스와 연동하여 실시간 알림을 받습니다.</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <Button variant="outline" size="sm" type="button">연동하기</Button>
                                        <Switch
                                            checked={formData.isSlackNotificationEnabled}
                                            onCheckedChange={(val) => handleChange('isSlackNotificationEnabled', val)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="notifications">
                    <Card>
                        <CardContent className="p-10 text-center text-gray-500">
                            준비 중인 기능입니다.
                        </CardContent>
                    </Card>
                </TabsContent>
                {/* Others similarly */}
            </Tabs>
        </form>
    );
}
