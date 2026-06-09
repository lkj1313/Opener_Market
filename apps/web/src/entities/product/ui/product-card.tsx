import Link from "next/link";
import type { Product } from "@opener/shared";
import { Card, CardContent } from "@/shared/ui";
import { Star } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.discountedPrice < product.price;

  return (
    <Link href={`/products/${product.id}`} className="block group">
      <Card className="overflow-hidden border-0 shadow-none hover:shadow-md transition-shadow p-3">
        <div className="aspect-square bg-muted rounded-lg overflow-hidden mb-3">
          <img
            src={product.images[0]?.url}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        <CardContent className="p-0 space-y-1">
          <p className="text-caption text-muted">{product.seller.shopName}</p>

          <h3 className="text-body-2 text-primary line-clamp-2 group-hover:underline">
            {product.name}
          </h3>

          <div className="flex items-center gap-2">
            {hasDiscount ? (
              <>
                <span className="text-title-3 text-error">
                  {product.discountedPrice.toLocaleString()}원
                </span>
                <span className="text-body-2 text-muted line-through">
                  {product.price.toLocaleString()}원
                </span>
              </>
            ) : (
              <span className="text-title-3 text-primary">
                {product.price.toLocaleString()}원
              </span>
            )}
          </div>

          {product.rating !== null && product.reviewCount > 0 && (
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-warning text-warning" />
              <span className="text-caption text-primary">
                {product.rating.toFixed(1)}
              </span>
              <span className="text-caption text-muted">
                ({product.reviewCount})
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
