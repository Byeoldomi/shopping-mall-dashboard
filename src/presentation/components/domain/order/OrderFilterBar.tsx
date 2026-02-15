import React from 'react';
import { Input } from '@/presentation/components/ui/input';
import { Search } from 'lucide-react';

interface OrderFilterBarProps {
    search: string;
    startDate: string;
    endDate: string;
    onSearch: (value: string) => void;
    onDateChange: (start: string, end: string) => void;
}

export const OrderFilterBar: React.FC<OrderFilterBarProps> = ({
    search,
    startDate,
    endDate,
    onSearch,
    onDateChange,
}) => {
    return (
        <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                    placeholder="주문번호 또는 고객명 검색"
                    value={search}
                    onChange={(e) => onSearch(e.target.value)}
                    className="pl-10"
                />
            </div>
            <div className="flex items-center gap-2">
                <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => onDateChange(e.target.value, endDate)}
                    className="w-40"
                />
                <span className="text-gray-500">~</span>
                <Input
                    type="date"
                    value={endDate}
                    onChange={(e) => onDateChange(startDate, e.target.value)}
                    className="w-40"
                />
            </div>
        </div>
    );
};
