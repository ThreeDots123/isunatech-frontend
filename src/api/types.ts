export interface ProductResponse {
  id: string;
  title: string;
  description: string;
  price: string; // Server returns as string (DECIMAL)
  stock: number;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductsListResponse {
  data: ProductResponse[];
  meta: PaginationMeta;
}

export interface CreateProductRequest {
  title: string;
  description: string;
  price: number;
  stock: number;
}

export interface UpdateProductRequest {
  title?: string;
  description?: string;
  price?: number;
  stock?: number;
}

export interface GetProductsParams {
  page?: number;
  limit?: number;
  search?: string;
}
