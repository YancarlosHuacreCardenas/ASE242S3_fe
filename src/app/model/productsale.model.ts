import { Category } from './category.model';

export interface ProductSale {
    productsSaleId?: number;
    category: Category;
    productName: string;
    price: number;
    availableStock: number;
    unitMeansurement: string;
    description?: string;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: string | null;
    restoredAt?: string | null;
}
