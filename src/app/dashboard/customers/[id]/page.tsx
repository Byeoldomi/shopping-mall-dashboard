'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/presentation/components/ui/button';
import { CustomerProfileCard } from '@/presentation/components/domain/customer/CustomerProfileCard';
import { CustomerOrderSummary } from '@/presentation/components/domain/customer/CustomerOrderSummary';
import { CustomerOrderHistory } from '@/presentation/components/domain/customer/CustomerOrderHistory';
import { PreferredCategoryChart } from '@/presentation/components/domain/customer/PreferredCategoryChart';
import { GetCustomerDetailUseCase, CustomerDetailResponse } from '@/application/use-cases/customer/GetCustomerDetailUseCase';
import { SupabaseCustomerRepository } from '@/infrastructure/repositories/SupabaseCustomerRepository';
import { SupabaseOrderRepository } from '@/infrastructure/repositories/SupabaseOrderRepository';

export default function CustomerDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [data, setData] = useState<CustomerDetailResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const customerRepo = new SupabaseCustomerRepository();
                const orderRepo = new SupabaseOrderRepository();
                const useCase = new GetCustomerDetailUseCase(customerRepo, orderRepo);

                const result = await useCase.execute(params.id as string);
                setData(result);
            } catch (err: any) {
                setError(err.message || '데이터를 불러오는 중 오류가 발생했습니다.');
            } finally {
                setIsLoading(false);
            }
        };

        if (params.id) {
            fetchData();
        }
    }, [params.id]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
                <p className="text-destructive font-medium">{error || '고객 정보를 찾을 수 없습니다.'}</p>
                <Button onClick={() => router.back()} variant="outline">
                    <ChevronLeft className="mr-2 h-4 w-4" /> 뒤로 가기
                </Button>
            </div>
        );
    }

    const { customer, orders } = data;

    return (
        <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" onClick={() => router.back()}>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <h1 className="text-3xl font-bold tracking-tight">{customer.name} 고객 상세</h1>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 왼쪽 열 - 프로필 카드 */}
                <div className="md:col-span-1">
                    <CustomerProfileCard customer={customer} />
                </div>

                {/* 오른쪽 열 - 요약 정보 및 차트 */}
                <div className="md:col-span-2 space-y-6">
                    <CustomerOrderSummary customer={customer} />
                    <PreferredCategoryChart customer={customer} />
                </div>
            </div>

            {/* 주문 히스토리 - 전체 너비 */}
            <div className="w-full">
                <CustomerOrderHistory orders={orders} />
            </div>
        </div>
    );
}
