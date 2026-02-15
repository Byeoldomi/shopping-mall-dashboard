import { Product, ProductStatus, Category } from '@/domain/entities/Product';

export interface ProductDto {
    id: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    status: string;
    statusLabel: string;
    imageUrl?: string;
    createdAt: string;
}

export const mapProductToDto = (product: Product): ProductDto => {
    const statusLabels: Record<ProductStatus, string> = {
        normal: '정상',
        low_stock: '부족',
        out_of_stock: '품절',
    };

    const categoryLabels: Record<Category, string> = {
        electronics: '전자제품',
        clothing: '의류',
        food: '식품',
        beauty: '뷰티',
        home: '생활/가구',
        sports: '스포츠',
        all: '전체',
    };

    return {
        ...product,
        category: categoryLabels[product.category] || product.category,
        statusLabel: statusLabels[product.status] || product.status,
    };
};
