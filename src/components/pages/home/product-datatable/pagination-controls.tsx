"use client";

import { Button } from "@/components/ui/button";
import { PaginationMeta } from "@/api/types";

interface PaginationControlsProps {
  pagination: PaginationMeta;
  loading: boolean;
  itemCount: number;
  onPageChange: (page: number) => void;
}

export function PaginationControls({
  pagination,
  loading,
  itemCount,
  onPageChange,
}: PaginationControlsProps) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-t">
      <div className="text-sm text-muted-foreground">
        Showing {itemCount} of {pagination.total} products
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(pagination.page - 1)}
          disabled={pagination.page === 1 || loading}
        >
          Previous
        </Button>
        <div className="text-sm">
          Page {pagination.page} of {pagination.totalPages || 1}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(pagination.page + 1)}
          disabled={pagination.page >= pagination.totalPages || loading}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

