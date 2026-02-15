import React from 'react';
import { Star } from 'lucide-react';
import { Customer } from '../../../../domain/entities/Customer';

interface CustomerTableProps {
    customers: Customer[];
    isLoading: boolean;
}

export const CustomerTable: React.FC<CustomerTableProps> = ({ customers, isLoading }) => {
    if (isLoading) {
        return (
            <div className="w-full bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                <div className="animate-pulse">
                    <div className="h-12 bg-gray-50 border-b border-gray-100" />
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="h-16 border-b border-gray-50 bg-white" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="w-full bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">고객명</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">이메일</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-center">주문수</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-right">총구매액</th>
                            <th className="px-6 py-4 text-sm font-semibold text-gray-600">가입일</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map((customer) => (
                            <tr key={customer.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-gray-900">{customer.name}</span>
                                        {customer.isVip && (
                                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">{customer.email}</td>
                                <td className="px-6 py-4 text-sm text-gray-600 text-center">{customer.orderCount}</td>
                                <td className="px-6 py-4 text-sm font-medium text-gray-900 text-right">
                                    ₩{customer.totalSpent.toLocaleString()}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-400">
                                    {new Date(customer.createdAt).toLocaleDateString('ko-KR')}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
