"use client";

import { Edit2, EyeIcon, Trash2Icon } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ProductResponse } from "@/api/types";

interface ColumnActions {
  onView?: (product: ProductResponse) => void;
  onEdit?: (product: ProductResponse) => void;
  onDelete?: (product: ProductResponse) => void;
}

export function createProductColumns(
  actions?: ColumnActions
): ColumnDef<ProductResponse>[] {
  return [
    {
      header: "Product",
      accessorKey: "title",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <div className="font-medium">{row.original.title}</div>
        </div>
      ),
    },
    {
      header: "Price",
      accessorKey: "price",
      cell: ({ row }) => (
        <div>₦{parseFloat(row.original.price).toFixed(2)}</div>
      ),
      enableSorting: false,
    },
    {
      header: "Stock",
      accessorKey: "stock",
      cell: ({ row }) => {
        const stock = row.original.stock;

        return (
          <Badge
            className={
              (cn("border-none focus-visible:outline-none"),
              stock > 0
                ? "bg-green-600/10 text-green-600 focus-visible:ring-green-600/20 dark:bg-green-400/10 dark:text-green-400 dark:focus-visible:ring-green-400/40 [a&]:hover:bg-green-600/5 dark:[a&]:hover:bg-green-400/5"
                : "bg-destructive/10 [a&]:hover:bg-destructive/5 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive")
            }
          >
            {stock ? `${stock} items left` : "Out of stock"}
          </Badge>
        );
      },
      enableSorting: false,
    },
    {
      header: "",
      accessorKey: "actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => actions?.onView?.(row.original)}
            title="View product"
          >
            <EyeIcon className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            title="Edit product"
            className="hover:bg-accent hover:text-accent-foreground"
            onClick={() => actions?.onEdit?.(row.original)}
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            title="Delete product"
            className="hover:bg-destructive hover:text-destructive-foreground"
            onClick={() => actions?.onDelete?.(row.original)}
          >
            <Trash2Icon className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
  ];
}

