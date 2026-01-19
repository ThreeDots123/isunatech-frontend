"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import apiClient from "@/api/interface";
import {
  ProductResponse,
  CreateProductRequest,
  UpdateProductRequest,
} from "@/api/types";

interface ProductFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: ProductResponse | null;
  onSuccess: () => void;
}

interface FormErrors {
  title?: string;
  description?: string;
  price?: string;
  stock?: string;
}

export default function ProductFormDialog({
  open,
  onOpenChange,
  product,
  onSuccess,
}: ProductFormDialogProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CreateProductRequest>({
    title: "",
    description: "",
    price: 0,
    stock: 0,
  });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title,
        description: product.description,
        price: parseFloat(product.price),
        stock: product.stock,
      });
    } else {
      setFormData({
        title: "",
        description: "",
        price: 0,
        stock: 0,
      });
    }
    setErrors({});
  }, [product, open]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    } else if (formData.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    } else if (formData.title.trim().length > 255) {
      newErrors.title = "Title must be less than 255 characters";
    }

    // Description validation
    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.trim().length < 3) {
      newErrors.description = "Description must be at least 3 characters";
    }

    // Price validation
    if (formData.price === undefined || formData.price === null) {
      newErrors.price = "Price is required";
    } else if (formData.price < 0) {
      newErrors.price = "Price must be greater than or equal to 0";
    } else if (formData.price > 999999.99) {
      newErrors.price = "Price must be less than 999,999.99";
    } else if (!/^\d+(\.\d{1,2})?$/.test(formData.price.toString())) {
      newErrors.price = "Price must have at most 2 decimal places";
    }

    // Stock validation
    if (formData.stock === undefined || formData.stock === null) {
      newErrors.stock = "Stock is required";
    } else if (!Number.isInteger(formData.stock)) {
      newErrors.stock = "Stock must be a whole number";
    } else if (formData.stock < 0) {
      newErrors.stock = "Stock must be greater than or equal to 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      if (product) {
        const updateData: UpdateProductRequest = {
          title: formData.title.trim(),
          description: formData.description.trim(),
          price: formData.price,
          stock: formData.stock,
        };
        const response = await apiClient.updateProduct(product.id, updateData);
        if (response.success) {
          onSuccess();
          onOpenChange(false);
        } else {
          alert(response.error?.message || "Failed to update product");
        }
      } else {
        const response = await apiClient.createProduct({
          title: formData.title.trim(),
          description: formData.description.trim(),
          price: formData.price,
          stock: formData.stock,
        });
        if (response.success) {
          onSuccess();
          onOpenChange(false);
          setFormData({ title: "", description: "", price: 0, stock: 0 });
        } else {
          alert(response.error?.message || "Failed to create product");
        }
      }
    } catch (error) {
      console.error("Error saving product:", error);
      alert("An error occurred while saving the product");
    } finally {
      setLoading(false);
    }
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "") {
      setFormData({ ...formData, price: 0 });
      setErrors({ ...errors, price: undefined });
      return;
    }
    const numValue = parseFloat(value);
    if (!isNaN(numValue)) {
      setFormData({ ...formData, price: numValue });
      setErrors({ ...errors, price: undefined });
    }
  };

  const handleStockChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "") {
      setFormData({ ...formData, stock: 0 });
      setErrors({ ...errors, stock: undefined });
      return;
    }
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue >= 0) {
      setFormData({ ...formData, stock: numValue });
      setErrors({ ...errors, stock: undefined });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Product" : "Create Product"}</DialogTitle>
          <DialogDescription>
            {product
              ? "Update the product information below."
              : "Fill in the details to create a new product."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">
                Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => {
                  setFormData({ ...formData, title: e.target.value });
                  if (errors.title) {
                    setErrors({ ...errors, title: undefined });
                  }
                }}
                placeholder="Product title"
                className={errors.title ? "border-destructive" : ""}
              />
              {errors.title && (
                <p className="text-sm text-destructive">{errors.title}</p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">
                Description <span className="text-destructive">*</span>
              </Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) => {
                  setFormData({ ...formData, description: e.target.value });
                  if (errors.description) {
                    setErrors({ ...errors, description: undefined });
                  }
                }}
                placeholder="Product description"
                className={errors.description ? "border-destructive" : ""}
              />
              {errors.description && (
                <p className="text-sm text-destructive">{errors.description}</p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="price">
                Price <span className="text-destructive">*</span>
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                max="999999.99"
                value={formData.price || ""}
                onChange={handlePriceChange}
                placeholder="0.00"
                className={errors.price ? "border-destructive" : ""}
              />
              {errors.price && (
                <p className="text-sm text-destructive">{errors.price}</p>
              )}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="stock">
                Stock <span className="text-destructive">*</span>
              </Label>
              <Input
                id="stock"
                type="number"
                min="0"
                value={formData.stock || ""}
                onChange={handleStockChange}
                placeholder="0"
                className={errors.stock ? "border-destructive" : ""}
              />
              {errors.stock && (
                <p className="text-sm text-destructive">{errors.stock}</p>
              )}
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
                setErrors({});
              }}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : product ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
