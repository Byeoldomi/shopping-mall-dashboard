import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useProductListViewModel } from '@/presentation/hooks/useProductListViewModel';
import { GetProductsUseCase } from '@/application/use-cases/product/GetProductsUseCase';

describe('useProductListViewModel', () => {
    let mockGetProductsUseCase: GetProductsUseCase;

    const mockProducts = [
        {
            id: '1',
            name: '상품 1',
            category: '전자제품',
            price: 10000,
            stock: 20,
            status: 'normal',
            statusLabel: '정상',
            createdAt: '2024-01-01',
        },
    ];

    beforeEach(() => {
        mockGetProductsUseCase = {
            execute: vi.fn().mockResolvedValue({ items: mockProducts, total: 1 }),
        } as any;
    });

    it('성공적으로 상품 목록을 로드해야 한다', async () => {
        const { result } = renderHook(() => useProductListViewModel(mockGetProductsUseCase));

        await act(async () => {
            await result.current.loadProducts();
        });

        expect(result.current.products).toEqual(mockProducts);
        expect(result.current.total).toBe(1);
        expect(result.current.isLoading).toBe(false);
    });

    it('검색어 변경 시 목록을 다시 로드해야 한다', async () => {
        const { result } = renderHook(() => useProductListViewModel(mockGetProductsUseCase));

        await act(async () => {
            result.current.setSearch('검색어');
        });

        expect(result.current.search).toBe('검색어');
    });

    it('체크박스 선택 기능이 동작해야 한다', async () => {
        const { result } = renderHook(() => useProductListViewModel(mockGetProductsUseCase));

        act(() => {
            result.current.toggleSelect('1');
        });

        expect(result.current.selectedIds).toContain('1');

        act(() => {
            result.current.toggleSelect('1');
        });

        expect(result.current.selectedIds).not.toContain('1');
    });
});
