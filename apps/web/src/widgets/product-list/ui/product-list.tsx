"use client";

import { useState } from "react";
import { useProducts } from "@/entities/product/model/use-products";
import { ProductCard } from "@/entities/product";
import { Loader, Pagination } from "@/shared/ui";
import { ApiError } from "@opener/shared";

interface ProductListProps {
  keyword?: string;
  sort?: string;
  categoryId?: string;
}

export function ProductList({ keyword, sort, categoryId }: ProductListProps) {
  const [page, setPage] = useState(1);
  const limit = 20;

  const { data, isLoading, isError, error } = useProducts({
    keyword,
    sort,
    categoryId,
    page,
    limit,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader size="md" />
      </div>
    );
  }

  if (isError) {
    const errorMessage =
      error instanceof ApiError
        ? error.message
        : "상품을 불러오는 중 오류가 발생했습니다.";
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-body-1 text-error">{errorMessage}</p>
      </div>
    );
  }

  const products = data?.data ?? [];
  const meta = data?.meta;

  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-body-1 text-muted">상품이 없습니다.</p>
      </div>
    );
  }

  const totalPages = meta?.totalPages ?? 1;
  const currentPage = meta?.page ?? page;

  const goToPage = (p: number) => {
    if (p < 1 || p > totalPages) return;
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
      />
    </div>
  );
}
