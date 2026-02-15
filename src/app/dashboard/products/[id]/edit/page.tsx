import React from 'react';
import { ProductForm } from '@/presentation/components/domain/product/ProductForm';

interface EditProductPageProps {
    params: {
        id: string;
    };
}

export default function EditProductPage({ params }: EditProductPageProps) {
    return (
        <div className="p-6">
            <ProductForm productId={params.id} />
        </div>
    );
}
