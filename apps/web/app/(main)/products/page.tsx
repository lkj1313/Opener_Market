import { ProductList } from "@/widgets/product-list";
import { ProductSort } from "@/features/product-sort";

interface ProductsPageProps {
  searchParams: Promise<{
    keyword?: string;
    sort?: string;
    categoryId?: string;
  }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;

  return (
    <div className="container mx-auto px-4 py-6 space-y-4">
      <div className="flex items-center justify-between">
        {params.keyword ? (
          <h1 className="text-title-2 text-primary">
            &quot;{params.keyword}&quot; 검색 결과
          </h1>
        ) : (
          <h1 className="text-title-2 text-primary">전체 상품</h1>
        )}
        <ProductSort />
      </div>
      <ProductList
        key={`${params.keyword}-${params.sort}-${params.categoryId}`}
        keyword={params.keyword}
        sort={params.sort}
        categoryId={params.categoryId}
      />
    </div>
  );
}
