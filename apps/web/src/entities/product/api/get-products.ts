import { api } from "@/shared/api";
import type { ProductListResponse } from "@opener/shared";

export interface GetProductsParams {
  keyword?: string;
  sort?: string;
  categoryId?: string;
  page?: number;
  limit?: number;
}

export async function getProducts(
  params?: GetProductsParams,
): Promise<ProductListResponse> {
  return api.get<ProductListResponse>("/products", {
    keyword: params?.keyword,
    sort: params?.sort,
    categoryId: params?.categoryId,
    page: params?.page,
    limit: params?.limit,
  });
}
