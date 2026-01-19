"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2, AlertCircle } from "lucide-react";
import { ProductResponse } from "@/api/types";

interface ProductDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: ProductResponse | null;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function ProductDetailDialog({
  open,
  onOpenChange,
  product,
  onEdit,
  onDelete,
}: ProductDetailDialogProps) {
  if (!product) return null;

  const handleEdit = () => {
    if (onEdit) {
      onEdit();
    }
    onOpenChange(false);
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete();
    }
    onOpenChange(false);
  };

  const stockStatus =
    product.stock > 20 ? "High" : product.stock > 5 ? "Medium" : "Low";
  const stockColor =
    product.stock > 20
      ? "text-green-600 dark:text-green-400"
      : product.stock > 5
      ? "text-yellow-600 dark:text-yellow-400"
      : "text-red-600 dark:text-red-400";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Product Details</DialogTitle>
          <DialogDescription>
            View and manage product information
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          {/* Product Overview */}
          <div>
            <div className="space-y-1 mb-4">
              <h2 className="text-2xl font-bold text-foreground">
                {product.title}
              </h2>
              <p className="text-sm text-muted-foreground">
                Product ID: {product.id}
              </p>
            </div>

            <p className="text-sm text-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Product Information Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted/40 rounded-lg p-4">
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Price
              </div>
              <div className="text-2xl font-bold text-foreground">
                ₦{parseFloat(product.price).toFixed(2)}
              </div>
            </div>

            <div className="bg-muted/40 rounded-lg p-4">
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                Stock Status
              </div>
              <div className={`text-2xl font-bold ${stockColor}`}>
                {product.stock} units
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {stockStatus} stock
              </div>
            </div>
          </div>

          {/* Low Stock Warning */}
          {product.stock <= 5 && (
            <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg p-3 flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-red-900 dark:text-red-100 text-sm">
                  Low Stock Alert
                </div>
                <p className="text-xs text-red-800 dark:text-red-200 mt-1">
                  This product is running low on stock. Consider reordering
                  soon.
                </p>
              </div>
            </div>
          )}

          {/* Created Date */}
          <div className="text-xs text-muted-foreground border-t border-border pt-4">
            Created on{" "}
            {new Date(product.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            <Button onClick={handleEdit} className="flex-1 gap-2">
              <Edit2 className="w-4 h-4" />
              Edit Product
            </Button>
            <Button
              onClick={handleDelete}
              variant="destructive"
              className="flex-1 gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
