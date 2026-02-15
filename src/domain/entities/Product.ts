import { z } from 'zod';

export type ProductStatus = 'normal' | 'low_stock' | 'out_of_stock';

export type Category = 'electronics' | 'clothing' | 'food' | 'beauty' | 'home' | 'sports' | 'all';

export interface Product {
    id: string;
    name: string;
    description?: string;
    category: Category;
    price: number;
    stock: number;
    images?: string[];
    status: ProductStatus;
    createdAt: string;
    updatedAt: string;
}

export const productSchema = z.object({
    name: z.string().min(1, '상품명을 입력해주세요.'),
    description: z.string().optional(),
    category: z.enum(['electronics', 'clothing', 'food', 'beauty', 'home', 'sports', 'all']),
    price: z.number().min(0, '가격은 0원 이상이어야 합니다.'),
    stock: z.number().min(0, '재고는 0개 이상이어야 합니다.'),
    status: z.enum(['normal', 'low_stock', 'out_of_stock']),
    images: z.array(z.string()).max(3, '이미지는 최대 3장까지 등록 가능합니다.').default([]),
});

// Zod 스키마의 default([])가 적용되어 있어도, z.infer에서는 optional로 추론될 수 있음
// 따라서 명시적으로 타입을 재정의하거나 Required를 사용해야 함.
export type ProductFormValues = z.infer<typeof productSchema> & { images: string[] };
