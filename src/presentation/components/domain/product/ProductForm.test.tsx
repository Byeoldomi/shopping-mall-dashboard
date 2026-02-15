import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ProductForm } from './ProductForm';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import React from 'react';

// Mock useRouter
const mockPush = vi.fn();
const mockBack = vi.fn();
const mockRefresh = vi.fn();

vi.mock('next/navigation', () => ({
    useRouter: () => ({
        push: mockPush,
        back: mockBack,
        refresh: mockRefresh,
    }),
}));

// Mock UseCases and Repository
// Since ProductForm instantiates them directly inside (Dependency Injection issue mentioned in code code),
// we might need to mock the classes globally or refactor ProductForm to accept props.
// However, looking at ProductForm.tsx:
// const createUseCase = new CreateProductUseCase(productRepository);
// This is hardcoded. To test this properly without refactoring, we need to mock the modules.

vi.mock('@/infrastructure/repositories/SupabaseProductRepository');
vi.mock('@/application/use-cases/product/CreateProductUseCase');
vi.mock('@/application/use-cases/product/UpdateProductUseCase');
vi.mock('@/application/use-cases/product/GetProductUseCase');

describe('ProductForm', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders the form correctly', () => {
        render(<ProductForm />);
        expect(screen.getByText('상품 등록')).toBeInTheDocument();
        expect(screen.getByLabelText(/상품명/)).toBeInTheDocument();
    });

    it('shows validation errors for required fields when submitting empty form', async () => {
        render(<ProductForm />);

        const saveButton = screen.getByText('저장');
        fireEvent.click(saveButton);

        // Expect Zod validation messages to appear near inputs
        // Note: The current implementation has a global error '상품명을 입력해주세요.', 
        // but we want per-field errors. 
        // We will look for multiple validation errors matching our Zod schema.

        await waitFor(() => {
            expect(screen.getByText('상품명을 입력해주세요.')).toBeInTheDocument();
        });

        // Price and Stock have default 0 in current implementation state but Zod min(0) allows 0.
        // However, if we clear them or if they are required to be positive? 
        // Schema: price: z.number().min(0, '가격은 0원 이상이어야 합니다.')
        // The default state is 0, so these might pass if 0 is valid.
        // Let's test negative value validation which is easier to trigger if we interpret "required" broadly.
        // Or better, let's treat "name" which is required.
    });

    it('shows error when price is negative', async () => {
        render(<ProductForm />);

        const priceInput = screen.getByLabelText(/판매가/);
        fireEvent.change(priceInput, { target: { value: '-1000' } });

        const saveButton = screen.getByText('저장');
        fireEvent.click(saveButton);

        await waitFor(() => {
            expect(screen.getByText('가격은 0원 이상이어야 합니다.')).toBeInTheDocument();
        });
    });
});
