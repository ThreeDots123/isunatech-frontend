import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import {
  ProductResponse,
  ProductsListResponse,
  CreateProductRequest,
  UpdateProductRequest,
  GetProductsParams,
} from "./types";

interface ApiError {
  message: string;
  statusCode?: number;
}

export type ApiResponse<T, E = ApiError> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: E;
    };

class ApiClient {
  private baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  private requestClient: AxiosInstance;

  constructor() {
    this.requestClient = axios.create({
      baseURL: this.baseUrl,
      timeout: 30000,
      withCredentials: true, // Include cookies in all requests
    });
  }

  /**
   * Get products with pagination and search
   * @param params - Query parameters (page, limit, search)
   */
  async getProducts(params?: GetProductsParams) {
    return this.execute<ProductsListResponse>({
      method: "GET",
      endpoint: "api/products",
      params,
    });
  }

  /**
   * Get a single product by ID
   * @param id - Product UUID
   */
  async getProduct(id: string) {
    return this.execute<ProductResponse>({
      method: "GET",
      endpoint: `api/products/${id}`,
    });
  }

  /**
   * Create a new product
   * @param data - Product data
   */
  async createProduct(data: CreateProductRequest) {
    return this.execute<ProductResponse>({
      method: "POST",
      endpoint: "api/products",
      data,
    });
  }

  /**
   * Update an existing product
   * @param id - Product UUID
   * @param data - Updated product data
   */
  async updateProduct(id: string, data: UpdateProductRequest) {
    return this.execute<ProductResponse>({
      method: "PUT",
      endpoint: `api/products/${id}`,
      data,
    });
  }

  /**
   * Delete a product (soft delete)
   * @param id - Product UUID
   */
  async deleteProduct(id: string) {
    return this.execute<void>({
      method: "DELETE",
      endpoint: `api/products/${id}`,
    });
  }

  /**
   * Make a request to the backend server.
   *
   * @param method - HTTP method
   * @param endpoint - API endpoint
   * @param data - Request data (for POST/PUT requests)
   * @param params - Query parameters
   * @param headers - request headers
   * @returns Promise resolving to API response
   */
  private async execute<T = any>(requestData: {
    method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
    endpoint: string;
    data?: any;
    params?: Record<string, any>;
    headers?: AxiosRequestConfig["headers"];
  }): Promise<ApiResponse<T>> {
    const { endpoint, method, data, params, headers } = requestData;
    const url = `/${endpoint.replace(/^\//, "")}`;

    try {
      // If data is FormData, don't set Content-Type header (let browser set it with boundary)
      const requestHeaders = { ...headers };
      if (data instanceof FormData) {
        delete (requestHeaders as any)?.["Content-Type"];
      }

      const response: AxiosResponse<any> = await this.requestClient.request({
        method,
        url,
        data,
        params,
        headers: requestHeaders,
        withCredentials: true,
      });

      // Handle 204 No Content responses (typically for DELETE requests)
      if (response.status === 204) {
        return {
          success: true,
          data: undefined as T,
        } as ApiResponse<T>;
      }

      // Backend wraps responses in { success: true, data: ... } format
      if (response.data?.success) {
        return {
          success: true,
          data: response.data.data,
        } as ApiResponse<T>;
      } else {
        return {
          success: false,
          error: response.data?.error || {
            message: "Unknown error occurred",
            statusCode: response.status,
          },
        } as ApiResponse<T>;
      }
    } catch (err) {
      console.error(
        `An error occurred when making request to the server.`,
        err
      );

      if (axios.isAxiosError(err)) {
        const errorData = err.response?.data;
        const errorMessage =
          errorData?.error?.message ||
          errorData?.message ||
          err.message ||
          "Unable to complete request call.";

        return {
          success: false,
          error: {
            statusCode: err.response?.status || err.status || 0,
            message: errorMessage,
          },
        };
      }

      return {
        success: false,
        error: {
          statusCode: 0,
          message:
            err instanceof Error
              ? err.message
              : "Unable to complete request call.",
        },
      };
    }
  }
}

const apiClientManager = new ApiClient();
export default apiClientManager;
