import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useProductFormViewModel } from '@/presentation/hooks/useProductFormViewModel';
import { CreateProductUseCase } from '@/application/use-cases/product/CreateProductUseCase';
import { UpdateProductUseCase } from '@/application/use-cases/product/UpdateProductUseCase';
import { GetProductUseCase } from '@/application/use-cases/product/GetProductUseCase';

describe('useProductFormViewModel', () => {
    let mockCreateUseCase: CreateProductUseCase;
    let mockUpdateUseCase: UpdateProductUseCase;
    let mockGetUseCase: GetProductUseCase;

    beforeEach(() => {
        mockCreateUseCase = { execute: vi.fn() } as any;
        mockUpdateUseCase = { execute: vi.fn() } as any;
        mockGetUseCase = { execute: vi.fn() } as any;
    });

    it('should initialize with default values', () => {
        const { result } = renderHook(() => useProductFormViewModel({
            createUseCase: mockCreateUseCase,
            updateUseCase: mockUpdateUseCase,
            getUseCase: mockGetUseCase
        }));

        expect(result.current.formData.name).toBe('');
        expect(result.current.formData.price).toBe(0);
        expect(result.current.formData.category).toBe('electronics');
    });

    it('should update form data', () => {
        const { result } = renderHook(() => useProductFormViewModel({
            createUseCase: mockCreateUseCase,
            updateUseCase: mockUpdateUseCase,
            getUseCase: mockGetUseCase
        }));

        act(() => {
            result.current.handleInputChange('name', '새 상품');
        });

        expect(result.current.formData.name).toBe('새 상품');
    });

    it('should call createUseCase on submit for new product', async () => {
        const { result } = renderHook(() => useProductFormViewModel({
            createUseCase: mockCreateUseCase,
            updateUseCase: mockUpdateUseCase,
            getUseCase: mockGetUseCase
        }));

        act(() => {
            result.current.handleInputChange('name', '새 상품');
            result.current.handleInputChange('price', 1000);
            result.current.handleInputChange('stock', 10);
        });

        await act(async () => {
            await result.current.handleSubmit();
        });

        expect(mockCreateUseCase.execute).toHaveBeenCalled();
    });

    it('should load product data for edit mode', async () => {
        const product = {
            id: '1',
            name: '기존 상품',
            category: 'electronics',
            price: 5000,
            stock: 5,
            status: 'normal',
            createdAt: '',
            updatedAt: ''
        };
        (mockGetUseCase.execute as any).mockResolvedValue(product);

        const { result } = renderHook(() => useProductFormViewModel({
            createUseCase: mockCreateUseCase,
            updateUseCase: mockUpdateUseCase,
            getUseCase: mockGetUseCase,
            productId: '1'
        }));

        // Initial render might not have data yet due to async fetch in useEffect
        // We might need to wait for the effect to run
        await act(async () => {
            // Wait for useEffect
        });

        expect(result.current.formData.name).toBe('기존 상품');
    });
});
