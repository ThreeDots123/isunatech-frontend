import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import apiClient from "@/api/interface";
import { ProductResponse, PaginationMeta } from "@/api/types";

interface UseProductPaginationOptions {
  defaultPage?: number;
  defaultLimit?: number;
  defaultSearch?: string;
}

interface UseProductPaginationReturn {
  products: ProductResponse[];
  pagination: PaginationMeta;
  loading: boolean;
  search: string;
  setPage: (page: number) => void;
  setSearch: (search: string) => void;
  refresh: () => void;
}

export function useProductPagination(
  options: UseProductPaginationOptions = {}
): UseProductPaginationReturn {
  const {
    defaultPage = 1,
    defaultLimit = 10,
    defaultSearch = "",
  } = options;

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Get values from URL or use defaults
  const page = parseInt(searchParams.get("page") || String(defaultPage), 10);
  const limit = parseInt(searchParams.get("limit") || String(defaultLimit), 10);
  const search = searchParams.get("search") || defaultSearch;

  const [products, setProducts] = useState<ProductResponse[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: defaultPage,
    limit: defaultLimit,
    total: 0,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(true);

  const updateURL = useCallback(
    (updates: { page?: number; limit?: number; search?: string }) => {
      const params = new URLSearchParams(searchParams.toString());
      
      if (updates.page !== undefined) {
        if (updates.page === defaultPage) {
          params.delete("page");
        } else {
          params.set("page", String(updates.page));
        }
      }
      
      if (updates.limit !== undefined) {
        if (updates.limit === defaultLimit) {
          params.delete("limit");
        } else {
          params.set("limit", String(updates.limit));
        }
      }
      
      if (updates.search !== undefined) {
        if (updates.search === "") {
          params.delete("search");
        } else {
          params.set("search", updates.search);
        }
      }

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams, defaultPage, defaultLimit]
  );

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await apiClient.getProducts({
        page,
        limit,
        search: search || undefined,
      });

      if (response.success) {
        setProducts(response.data.data);
        setPagination(response.data.meta);
      } else {
        console.error("Failed to fetch products:", response.error);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }, [page, limit, search]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const setPage = useCallback(
    (newPage: number) => {
      updateURL({ page: newPage });
    },
    [updateURL]
  );

  const setSearch = useCallback(
    (newSearch: string) => {
      updateURL({ search: newSearch, page: 1 }); // Reset to page 1 on search
    },
    [updateURL]
  );

  return {
    products,
    pagination,
    loading,
    search,
    setPage,
    setSearch,
    refresh: fetchProducts,
  };
}

