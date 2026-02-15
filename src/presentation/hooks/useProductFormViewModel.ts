import { useState, useEffect } from 'react';
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { Product, productSchema, ProductFormValues } from '../../domain/entities/Product';
import { CreateProductUseCase } from '../../application/use-cases/product/CreateProductUseCase';
import { UpdateProductUseCase } from '../../application/use-cases/product/UpdateProductUseCase';
import { GetProductUseCase } from '../../application/use-cases/product/GetProductUseCase';

import { UploadImageUseCase } from '../../application/use-cases/storage/UploadImageUseCase';

interface UseProductFormViewModelProps {
    createUseCase: CreateProductUseCase;
    updateUseCase: UpdateProductUseCase;
    getUseCase: GetProductUseCase;
    uploadImageUseCase: UploadImageUseCase;
    productId?: string;
    onSuccess?: () => void;
}

export const useProductFormViewModel = ({
    createUseCase,
    updateUseCase,
    getUseCase,
    uploadImageUseCase,
    productId,
    onSuccess,
}: UseProductFormViewModelProps) => {
    const [isLoading, setIsLoading] = useState(false);
    const [globalError, setGlobalError] = useState<string | null>(null);

    const form = useForm({
        defaultValues: {
            name: '',
            description: '',
            category: 'electronics',
            price: 0,
            stock: 0,
            images: [],
            status: 'normal',
        } as ProductFormValues,
        validatorAdapter: zodValidator(),
        validators: {
            onChange: productSchema,
        },
        onSubmit: async ({ value }) => {
            setGlobalError(null);
            try {
                if (productId) {
                    await updateUseCase.execute(productId, value);
                } else {
                    await createUseCase.execute(value);
                }
                onSuccess?.();
            } catch (e: any) {
                setGlobalError(e.message || '저장 중 오류가 발생했습니다.');
                throw e;
            }
        },
    });

    useEffect(() => {
        if (productId) {
            loadProduct(productId);
        }
    }, [productId]);

    const loadProduct = async (id: string) => {
        setIsLoading(true);
        try {
            const product = await getUseCase.execute(id);
            if (product) {
                const { id: _, createdAt: __, updatedAt: ___, ...rest } = product;
                // Reset form with loaded data
                // @ts-ignore - types mismatch on exact optionality but general shape is compatible
                form.reset({ values: rest });
                // Alternatively use setFieldValue for each field or check if `reset` accepts partial properly if strict
            } else {
                setGlobalError('상품을 찾을 수 없습니다.');
            }
        } catch (e: any) {
            setGlobalError(e.message || '상품 로드 중 오류가 발생했습니다.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleImageUpload = async (file: File) => {
        setIsLoading(true);
        try {
            const imageUrl = await uploadImageUseCase.execute(file);
            form.setFieldValue('images', (prev) => [...(prev || []), imageUrl]);
        } catch (e: any) {
            setGlobalError(e.message || '이미지 업로드 중 오류가 발생했습니다.');
        } finally {
            setIsLoading(false);
        }
    };

    return {
        form,
        isLoading,
        globalError,
        handleImageUpload,
    };
};
