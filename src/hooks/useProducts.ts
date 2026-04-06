import { useQuery, useMutation, useQueryClient } from 'react-query';
import { productService } from '../services/api';
import { Product, ProductFormData } from '../types';

/**
 * Hook to fetch all products
 */
export const useProducts = () => {
  return useQuery<Product[], Error>('products', () => productService.getProducts(), {
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
    refetchOnWindowFocus: false,
  });
};

/**
 * Hook to fetch a single product by ID
 */
export const useProductById = (id: string | undefined) => {
  return useQuery<Product, Error>(
    ['product', id],
    () => {
      if (!id) throw new Error('Product ID is required');
      return productService.getProductById(id);
    },
    {
      enabled: !!id, // Only fetch when ID is available
      staleTime: 5 * 60 * 1000,
      retry: 2,
    }
  );
};

/**
 * Hook to create a new product
 */
export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation(
    (data: ProductFormData) => productService.createProduct(data),
    {
      onSuccess: () => {
        // Invalidate products list to refetch
        queryClient.invalidateQueries('products');
      },
    }
  );
};

/**
 * Hook to update a product
 */
export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation(
    ({ id, data }: { id: string; data: ProductFormData }) =>
      productService.updateProduct(id, data),
    {
      onSuccess: (updatedProduct) => {
        // Invalidate products list and specific product
        queryClient.invalidateQueries('products');
        queryClient.invalidateQueries(['product', updatedProduct.id]);
      },
    }
  );
};

/**
 * Hook to delete a product
 */
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation(
    (id: string) => productService.deleteProduct(id),
    {
      onSuccess: () => {
        // Invalidate products list to refetch
        queryClient.invalidateQueries('products');
      },
    }
  );
};
