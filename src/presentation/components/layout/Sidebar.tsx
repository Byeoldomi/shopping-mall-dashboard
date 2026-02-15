'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    BarChart3,
    Settings
} from 'lucide-react';
import { cn } from '@/shared/utils/cn';

const menuItems = [
    { name: '대시보드', href: '/dashboard', icon: LayoutDashboard },
    { name: '상품관리', href: '/dashboard/products', icon: Package },
    { name: '주문관리', href: '/dashboard/orders', icon: ShoppingCart },
    { name: '고객관리', href: '/dashboard/customers', icon: Users },
    { name: '매출 분석', href: '/dashboard/sales', icon: BarChart3 },
    { name: '설정', href: '/dashboard/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-white border-r h-screen sticky top-0 flex flex-col">
            <div className="p-6">
                <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
                    <ShoppingCart className="w-6 h-6" />
                    Admin Mall
                </h1>
            </div>
            <nav className="flex-1 px-4 space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                                isActive
                                    ? "bg-blue-50 text-blue-600"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )}
                        >
                            <Icon className="w-5 h-5" />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t">
                <p className="text-xs text-center text-gray-400">© 2026 Admin Dashboard</p>
            </div>
        </aside>
    );
}
