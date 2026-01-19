"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import ProductDatatable from "./product-datatable";
import ProductFormDialog from "./product-form-dialog";
import DeleteConfirmationDialog from "./delete-confirmation-dialog";
import ProductDetailDialog from "./product-detail-dialog";
import { ProductResponse } from "@/api/types";

export default function HomeComponent() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] =
    useState<ProductResponse | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const isTransitioningRef = useRef(false);

  const handleCreateSuccess = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleEdit = (product: ProductResponse) => {
    setSelectedProduct(product);
    setEditDialogOpen(true);
  };

  const handleDelete = (product: ProductResponse) => {
    setSelectedProduct(product);
    setDeleteDialogOpen(true);
  };

  const handleView = (product: ProductResponse) => {
    setSelectedProduct(product);
    setDetailDialogOpen(true);
  };

  const handleEditSuccess = () => {
    setRefreshKey((prev) => prev + 1);
    setEditDialogOpen(false);
    setSelectedProduct(null);
  };

  const handleDeleteSuccess = () => {
    setRefreshKey((prev) => prev + 1);
    setDeleteDialogOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-foreground mb-1">
                Products
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage and organize your product catalog
              </p>
            </div>
            <Button
              onClick={() => setCreateDialogOpen(true)}
              className="gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Product
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <ProductDatatable
          refreshKey={refreshKey}
          refreshTrigger={refreshKey}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      {/* Dialogs */}
      <ProductFormDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onSuccess={handleCreateSuccess}
      />

      <ProductFormDialog
        open={editDialogOpen}
        onOpenChange={(open) => {
          setEditDialogOpen(open);
          if (!open) setSelectedProduct(null);
        }}
        product={selectedProduct}
        onSuccess={handleEditSuccess}
      />

      <DeleteConfirmationDialog
        open={deleteDialogOpen}
        onOpenChange={(open) => {
          setDeleteDialogOpen(open);
          if (!open) setSelectedProduct(null);
        }}
        product={selectedProduct}
        onSuccess={handleDeleteSuccess}
      />

      <ProductDetailDialog
        open={detailDialogOpen}
        onOpenChange={(open) => {
          setDetailDialogOpen(open);
          if (!open && !isTransitioningRef.current) {
            setSelectedProduct(null);
          }
          isTransitioningRef.current = false;
        }}
        product={selectedProduct}
        onEdit={() => {
          isTransitioningRef.current = true;
          setDetailDialogOpen(false);
          // selectedProduct is already set, so edit dialog will use it
          setEditDialogOpen(true);
        }}
        onDelete={() => {
          isTransitioningRef.current = true;
          setDetailDialogOpen(false);
          // selectedProduct is already set, so delete dialog will use it
          setDeleteDialogOpen(true);
        }}
      />
    </div>
  );
}
