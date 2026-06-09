import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const goTo = (p: number) => {
    if (p < 1 || p > totalPages) return;
    onPageChange(p);
  };

  const pages: (number | "ellipsis")[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 2 && i <= currentPage + 2)
    ) {
      if (
        pages.length > 0 &&
        typeof pages[pages.length - 1] === "number" &&
        i !== (pages[pages.length - 1] as number) + 1
      ) {
        pages.push("ellipsis");
      }
      pages.push(i);
    }
  }

  return (
    <div className="flex items-center justify-center gap-2 pt-4">
      <button
        onClick={() => goTo(currentPage - 1)}
        disabled={currentPage <= 1}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg border transition-colors",
          currentPage <= 1
            ? "border-muted bg-muted text-muted-foreground cursor-not-allowed"
            : "border-border bg-background text-primary hover:bg-accent"
        )}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((p, i) =>
        p === "ellipsis" ? (
          <span key={`ellipsis-${i}`} className="text-muted-foreground px-1">
            ...
          </span>
        ) : (
          <button
            key={p}
            onClick={() => goTo(p)}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors",
              p === currentPage
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-background text-primary hover:bg-accent"
            )}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => goTo(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg border transition-colors",
          currentPage >= totalPages
            ? "border-muted bg-muted text-muted-foreground cursor-not-allowed"
            : "border-border bg-background text-primary hover:bg-accent"
        )}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
