import { useState, useCallback, useEffect } from 'react';
import { GetProductsUseCase } from '../../application/use-cases/product/GetProductsUseCase';
import { ProductDto } from '../../application/dtos/ProductDto';
import { Category, ProductStatus } from '../../domain/entities/Product';

export const useProductListViewModel = (getProductsUseCase: GetProductsUseCase) => {
    const [products, setProducts] = useState<ProductDto[]>([]);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState<Category | 'all'>('all');
    const [status, setStatus] = useState<ProductStatus | 'all'>('all');
    const [page, setPage] = useState(1);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const loadProducts = useCallback(async () => {
        setIsLoading(true);
        try {
            const result = await getProductsUseCase.execute({
                search,
                category: category === 'all' ? undefined : category,
                status: status === 'all' ? undefined : status,
                page,
                limit: 10,
            });
            setProducts(result.items);
            setTotal(result.total);
        } catch (error) {
            console.error('Failed to load products:', error);
        } finally {
            setIsLoading(false);
        }
    }, [getProductsUseCase, search, category, status, page]);

    useEffect(() => {
        loadProducts();
    }, [loadProducts]);

    const toggleSelect = (id: string) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(selectedId => selectedId !== id) : [...prev, id]
        );
    };

    const toggleSelectAll = (ids: string[]) => {
        setSelectedIds(prev => (prev.length === ids.length ? [] : ids));
    };

    return {
        products,
        total,
        isLoading,
        search,
        setSearch,
        category,
        setCategory,
        status,
        setStatus,
        page,
        setPage,
        selectedIds,
        toggleSelect,
        toggleSelectAll,
        loadProducts,
    };
};
