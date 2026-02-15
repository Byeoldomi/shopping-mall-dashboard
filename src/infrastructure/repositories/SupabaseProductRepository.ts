import { IProductRepository, GetProductsParams, ProductListResult } from '../../domain/repositories/IProductRepository';
import { Product, Category, ProductStatus } from '../../domain/entities/Product';

export class SupabaseProductRepository implements IProductRepository {
    private mockProducts: Product[] = [
        {
            id: '1',
            name: '아이폰 15 프로',
            description: '강력한 티타늄 디자인과 A17 Pro 칩셋',
            category: 'electronics',
            price: 1550000,
            stock: 25,
            status: 'normal',
            images: ['https://images.unsplash.com/photo-1696446701796-da61225697cc?w=100&h=100&fit=crop'],
            createdAt: '2024-02-01T00:00:00Z',
            updatedAt: '2024-02-01T00:00:00Z',
        },
        {
            id: '2',
            name: '맥북 에어 M3',
            description: '가장 얇고 가벼운 노트북에 M3 칩 탑재',
            category: 'electronics',
            price: 1390000,
            stock: 8,
            status: 'low_stock',
            images: ['https://images.unsplash.com/photo-1517336714460-d130ed209865?w=100&h=100&fit=crop'],
            createdAt: '2024-02-02T00:00:00Z',
            updatedAt: '2024-02-02T00:00:00Z',
        },
        {
            id: '3',
            name: '오버핏 기모 후드티',
            description: '편안하고 따뜻한 데일리 후드티',
            category: 'clothing',
            price: 49000,
            stock: 50,
            status: 'normal',
            images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=100&h=100&fit=crop'],
            createdAt: '2024-02-03T00:00:00Z',
            updatedAt: '2024-02-03T00:00:00Z',
        },
        {
            id: '4',
            name: '유기농 사과 5kg',
            description: '청송산 직송 신선한 유기농 사과',
            category: 'food',
            price: 25000,
            stock: 0,
            status: 'out_of_stock',
            images: ['https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=100&h=100&fit=crop'],
            createdAt: '2024-02-04T00:00:00Z',
            updatedAt: '2024-02-04T00:00:00Z',
        },
    ];

    async findAll(params: GetProductsParams): Promise<ProductListResult> {
        let filtered = [...this.mockProducts];

        if (params.search) {
            filtered = filtered.filter(p => p.name.includes(params.search!));
        }

        if (params.category && params.category !== 'all') {
            filtered = filtered.filter(p => p.category === params.category);
        }

        if (params.status && params.status !== 'all') {
            filtered = filtered.filter(p => p.status === params.status);
        }

        const total = filtered.length;
        const page = params.page || 1;
        const limit = params.limit || 10;
        const start = (page - 1) * limit;
        const items = filtered.slice(start, start + limit);

        return { items, total };
    }

    async findById(id: string): Promise<Product | null> {
        return this.mockProducts.find(p => p.id === id) || null;
    }

    async save(productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
        const newProduct: Product = {
            ...productData,
            id: Math.random().toString(36).substring(2, 9),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        this.mockProducts.unshift(newProduct);
        return newProduct;
    }

    async update(id: string, productData: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Product> {
        const index = this.mockProducts.findIndex(p => p.id === id);
        if (index === -1) {
            throw new Error('Product not found');
        }

        const updatedProduct: Product = {
            ...this.mockProducts[index],
            ...productData,
            updatedAt: new Date().toISOString(),
        };

        this.mockProducts[index] = updatedProduct;
        return updatedProduct;
    }

    async delete(id: string): Promise<void> {
        this.mockProducts = this.mockProducts.filter(p => p.id !== id);
    }

    async deleteMany(ids: string[]): Promise<void> {
        this.mockProducts = this.mockProducts.filter(p => !ids.includes(p.id));
    }
}
