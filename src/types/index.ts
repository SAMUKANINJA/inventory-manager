/**
 * Product Type Definition (matches MockAPI schema)
 */
export interface Product {
  id: string;
  name: string;
  categoria: string;
  preco: number;
  quantidade: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Product Form Data (for create/edit)
 */
export interface ProductFormData {
  name: string;
  categoria: string;
  preco: string; // String to support form input
  quantidade: string; // String to support form input
}

/**
 * API Response Type
 */
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

/**
 * Navigation Stack Params
 */
export type RootStackParamList = {
  ProductsList: undefined;
  ProductDetails: { productId: string };
  CreateProduct: undefined;
  EditProduct: { productId: string };
};

/**
 * Validation Errors Type
 */
export interface ValidationErrors {
  name?: string;
  categoria?: string;
  preco?: string;
  quantidade?: string;
}
