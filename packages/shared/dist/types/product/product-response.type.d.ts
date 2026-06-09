export interface SellerSummary {
    id: string;
    shopName: string;
}
export interface ProductDiscount {
    id: string;
    productId: string;
    type: 'PERCENT' | 'FIXED';
    value: number;
    startAt: string | null;
    endAt: string | null;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}
export interface Product {
    id: string;
    name: string;
    description: string | null;
    price: number;
    stock: number;
    salesCount: number;
    rating: number | null;
    reviewCount: number;
    status: string;
    categoryId: string | null;
    sellerId: string;
    seller: SellerSummary;
    discounts: ProductDiscount[];
    discountedPrice: number;
    createdAt: string;
    updatedAt: string;
}
export interface ProductListResponse {
    data: Product[];
    meta: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
