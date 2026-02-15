'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/presentation/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/presentation/components/ui/card';
import { Input } from '@/presentation/components/ui/input';
import { Label } from '@/presentation/components/ui/label';
import { Textarea } from '@/presentation/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/presentation/components/ui/select';
import { useProductFormViewModel } from '@/presentation/hooks/useProductFormViewModel';
import { CreateProductUseCase } from '@/application/use-cases/product/CreateProductUseCase';
import { UpdateProductUseCase } from '@/application/use-cases/product/UpdateProductUseCase';
import { GetProductUseCase } from '@/application/use-cases/product/GetProductUseCase';
import { SupabaseProductRepository } from '@/infrastructure/repositories/SupabaseProductRepository';
import { Category } from '@/domain/entities/Product';
import { Plus, X, Image as ImageIcon, Sparkles, Tag, ChevronLeft } from 'lucide-react';
import { useStore } from '@tanstack/react-form';
import { SupabaseStorageRepository } from '@/infrastructure/repositories/SupabaseStorageRepository';
import { UploadImageUseCase } from '@/application/use-cases/storage/UploadImageUseCase';

interface ProductFormProps {
    productId?: string;
}

export const ProductForm: React.FC<ProductFormProps> = ({ productId }) => {
    const router = useRouter();

    // Dependency Injection (Normally this would be handled by a DI container or higher-level component)
    const productRepository = new SupabaseProductRepository();
    const storageRepository = new SupabaseStorageRepository();

    const createUseCase = new CreateProductUseCase(productRepository);
    const updateUseCase = new UpdateProductUseCase(productRepository);
    const getUseCase = new GetProductUseCase(productRepository);
    const uploadImageUseCase = new UploadImageUseCase(storageRepository);

    const {
        form,
        isLoading,
        globalError,
        handleImageUpload,
    } = useProductFormViewModel({
        createUseCase,
        updateUseCase,
        getUseCase,
        uploadImageUseCase,
        productId,
        onSuccess: () => {
            router.push('/dashboard/products');
            router.refresh();
        }
    });

    // Subscribe to form state for global loading/submitting capability
    const formState = useStore(form.store);

    const categories: { label: string; value: Category }[] = [
        { label: '전자제품', value: 'electronics' },
        { label: '의류', value: 'clothing' },
        { label: '식품', value: 'food' },
        { label: '뷰티', value: 'beauty' },
        { label: '홈/리빙', value: 'home' },
        { label: '스포츠', value: 'sports' },
    ];

    if (isLoading) {
        return (
            <div className="flex h-[400px] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
        );
    }

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                form.handleSubmit();
            }}
            className="space-y-6 max-w-5xl mx-auto pb-10"
        >
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="icon" type="button" onClick={() => router.back()}>
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {productId ? '상품 수정' : '상품 등록'}
                    </h1>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" type="button" onClick={() => router.back()}>취소</Button>
                    <Button
                        type="submit"
                        disabled={formState.isSubmitting}
                    >
                        {formState.isSubmitting ? '저장 중...' : '저장'}
                    </Button>
                </div>
            </div>

            {globalError && (
                <div className="p-3 text-sm font-medium text-destructive bg-destructive/10 rounded-md border border-destructive/20">
                    {globalError}
                </div>
            )}

            <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
                {/* Main Form Area */}
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>기본 정보</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <form.Field
                                name="name"
                                children={(field) => (
                                    <div className="space-y-2">
                                        <Label htmlFor="name">상품명 <span className="text-destructive">*</span></Label>
                                        <Input
                                            id="name"
                                            placeholder="상품명을 입력하세요"
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                        />
                                        {field.state.meta.errors ? (
                                            <p className="text-destructive text-xs">{field.state.meta.errors.join(', ')}</p>
                                        ) : null}
                                    </div>
                                )}
                            />

                            <form.Field
                                name="description"
                                children={(field) => (
                                    <div className="space-y-2">
                                        <Label htmlFor="description">상품 설명</Label>
                                        <Textarea
                                            id="description"
                                            placeholder="상품에 대한 상세 설명을 입력하세요"
                                            rows={5}
                                            value={field.state.value || ''}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                        />
                                        {field.state.meta.errors ? (
                                            <p className="text-destructive text-xs">{field.state.meta.errors.join(', ')}</p>
                                        ) : null}
                                    </div>
                                )}
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <form.Field
                                    name="category"
                                    children={(field) => (
                                        <div className="space-y-2">
                                            <Label htmlFor="category">카테고리</Label>
                                            <Select
                                                value={field.state.value}
                                                onValueChange={(val) => field.handleChange(val as Category)}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="카테고리 선택" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {categories.map((cat) => (
                                                        <SelectItem key={cat.value} value={cat.value}>
                                                            {cat.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {field.state.meta.errors ? (
                                                <p className="text-destructive text-xs">{field.state.meta.errors.join(', ')}</p>
                                            ) : null}
                                        </div>
                                    )}
                                />

                                <form.Field
                                    name="price"
                                    children={(field) => (
                                        <div className="space-y-2">
                                            <Label htmlFor="price">판매가 (원)</Label>
                                            <Input
                                                id="price"
                                                type="number"
                                                placeholder="0"
                                                value={field.state.value}
                                                onBlur={field.handleBlur}
                                                onChange={(e) => field.handleChange(Number(e.target.value))}
                                            />
                                            {field.state.meta.errors ? (
                                                <p className="text-destructive text-xs">{field.state.meta.errors.join(', ')}</p>
                                            ) : null}
                                        </div>
                                    )}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <form.Field
                                    name="stock"
                                    children={(field) => (
                                        <div className="space-y-2">
                                            <Label htmlFor="stock">재고 수량</Label>
                                            <Input
                                                id="stock"
                                                type="number"
                                                placeholder="0"
                                                value={field.state.value}
                                                onBlur={field.handleBlur}
                                                onChange={(e) => field.handleChange(Number(e.target.value))}
                                            />
                                            {field.state.meta.errors ? (
                                                <p className="text-destructive text-xs">{field.state.meta.errors.join(', ')}</p>
                                            ) : null}
                                        </div>
                                    )}
                                />

                                <form.Field
                                    name="status"
                                    children={(field) => (
                                        <div className="space-y-2">
                                            <Label htmlFor="status">상품 상태</Label>
                                            <Select
                                                value={field.state.value}
                                                onValueChange={(val) => field.handleChange(val as any)}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="판매 상태 선택" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="normal">정상 판매</SelectItem>
                                                    <SelectItem value="low_stock">재고 소량</SelectItem>
                                                    <SelectItem value="out_of_stock">품절</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            {field.state.meta.errors ? (
                                                <p className="text-destructive text-xs">{field.state.meta.errors.join(', ')}</p>
                                            ) : null}
                                        </div>
                                    )}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* AI Helper Section */}
                    <Card className="border-primary/20 bg-primary/5">
                        <CardHeader>
                            <CardTitle className="inline-flex items-center gap-2 text-primary">
                                <Sparkles className="h-5 w-5" />
                                AI 도우미
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-3">
                                <Button
                                    variant="outline"
                                    type="button"
                                    className="gap-2 bg-white"
                                    onClick={() => alert('AI 상품 설명 생성 기능을 개발 중입니다.')}
                                >
                                    <Sparkles className="h-4 w-4 text-primary" />
                                    상품 설명 요약 생성
                                </Button>
                                <Button
                                    variant="outline"
                                    type="button"
                                    className="gap-2 bg-white"
                                    onClick={() => alert('SEO 태그 추천 기능을 개발 중입니다.')}
                                >
                                    <Tag className="h-4 w-4 text-blue-500" />
                                    SEO 키워드 추천
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar/Image Area */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>상품 이미지</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <form.Field
                                name="images"
                                mode="array"
                                children={(field) => (
                                    <>
                                        {/* Drag and Drop Area */}
                                        <div className="relative">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        if ((field.state.value?.length || 0) < 3) {
                                                            handleImageUpload(file);
                                                        } else {
                                                            alert('이미지는 최대 3장까지 등록 가능합니다.');
                                                        }
                                                        e.target.value = '';
                                                    }
                                                }}
                                                disabled={isLoading || (field.state.value?.length || 0) >= 3}
                                            />
                                            <div
                                                className={`border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center gap-2 transition-colors ${(field.state.value?.length || 0) >= 3 ? 'opacity-50 cursor-not-allowed bg-muted' : 'cursor-pointer hover:bg-muted/50'
                                                    }`}
                                            >
                                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                                    <Plus className="h-6 w-6 text-primary" />
                                                </div>
                                                <div className="text-center">
                                                    <p className="text-sm font-medium">이미지 업로드</p>
                                                    <p className="text-xs text-muted-foreground">클릭하여 이미지를 선택하세요</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Image Previews */}
                                        <div className="grid grid-cols-2 gap-2">
                                            {field.state.value?.map((img, index) => (
                                                <div key={index} className="relative aspect-square rounded-md overflow-hidden border">
                                                    <img src={img} alt={`Product ${index}`} className="h-full w-full object-cover" />
                                                    <button
                                                        type="button"
                                                        className="absolute top-1 right-1 h-6 w-6 bg-black/60 rounded-full flex items-center justify-center text-white hover:bg-black/80 z-20"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            e.stopPropagation();
                                                            field.removeValue(index);
                                                        }}
                                                    >
                                                        <X className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            ))}
                                            {(!field.state.value || field.state.value.length < 3) && (
                                                <div className="aspect-square bg-muted/30 border border-dashed rounded-md flex items-center justify-center text-muted-foreground">
                                                    <ImageIcon className="h-8 w-8 opacity-20" />
                                                </div>
                                            )}
                                        </div>
                                        <p className="text-xs text-muted-foreground">최대 3장까지 업로드 가능합니다.</p>
                                        {field.state.meta.errors ? (
                                            <p className="text-destructive text-xs">{field.state.meta.errors.join(', ')}</p>
                                        ) : null}
                                    </>
                                )}
                            />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </form>
    );
};
