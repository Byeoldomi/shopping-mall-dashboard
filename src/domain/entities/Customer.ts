export interface PreferredCategory {
    name: string;
    percentage: number;
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    phone?: string;
    orderCount: number;
    totalSpent: number;
    createdAt: string;
    isVip: boolean;
    preferredCategories?: PreferredCategory[];
}

export interface CustomerStats {
    totalCustomers: number;
    newCustomersThisMonth: number;
    vipCount: number;
}
