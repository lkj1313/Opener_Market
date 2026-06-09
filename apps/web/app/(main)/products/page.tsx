import { ProductList } from "@/widgets/product-list";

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
    <div className="container mx-auto px-4 py-6">
      {params.keyword && (
        <h1 className="text-title-2 text-primary mb-4">
          &quot;{params.keyword}&quot; 검색 결과
        </h1>
      )}
      <ProductList
        keyword={params.keyword}
        sort={params.sort}
        categoryId={params.categoryId}
      />
    </div>
  );
}
