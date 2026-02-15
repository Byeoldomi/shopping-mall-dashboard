export interface StoreSettings {
    name: string;
    logoUrl: string;
    currency: string;
    isTaxIncluded: boolean;
    lowStockThreshold: number;
    isEmailNotificationEnabled: boolean;
    isSlackNotificationEnabled: boolean;
}
