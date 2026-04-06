import axios from 'axios';
import { Product, ProductFormData } from '../types';
import { apiConfig } from '../config/api.config';
import { handleError, logger } from '../utils/errorHandler';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: apiConfig.API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: apiConfig.TIMEOUT_MS,
});

/**
 * Sanitizar string para evitar injeções
 */
const sanitizeString = (value: string): string => {
  return value.trim().substring(0, apiConfig.VALIDATION.MAX_STRING_LENGTH);
};

/**
 * Validar preço (deve ser número positivo)
 */
const validatePrice = (price: number): boolean => {
  return (
    !isNaN(price) &&
    price >= apiConfig.VALIDATION.MIN_PRICE &&
    price <= apiConfig.VALIDATION.MAX_PRICE
  );
};

/**
 * Validar quantidade (deve ser inteiro não-negativo)
 */
const validateQuantity = (quantity: number): boolean => {
  return (
    Number.isInteger(quantity) &&
    quantity >= apiConfig.VALIDATION.MIN_QUANTITY &&
    quantity <= apiConfig.VALIDATION.MAX_QUANTITY
  );
};

/**
 * API Service for Product Management
 */
export const productService = {
  /**
   * Get all products
   */
  getProducts: async (): Promise<Product[]> => {
    try {
      logger.info('Fetching products');
      const response = await api.get<Product[]>('/');
      logger.info(`Fetched ${response.data.length} products`);
      return response.data;
    } catch (error: unknown) {
      const appError = handleError('getProducts', error);
      throw appError;
    }
  },

  /**
   * Get a single product by ID
   */
  getProductById: async (id: string): Promise<Product> => {
    try {
      // Validação de ID
      if (!id || !id.trim()) {
        throw new Error('Product ID is required');
      }

      logger.info(`Fetching product: ${id}`);
      const response = await api.get<Product>(`/${id}`);
      return response.data;
    } catch (error: unknown) {
      const appError = handleError('getProductById', error, { id });
      throw appError;
    }
  },

  /**
   * Create a new product
   */
  createProduct: async (data: ProductFormData): Promise<Product> => {
    try {
      // Validação de segurança
      const name = sanitizeString(data.name);
      const categoria = sanitizeString(data.categoria);
      const preco = parseFloat(data.preco);
      const quantidade = parseInt(data.quantidade, 10);

      // Verificar valores vazios
      if (!name || !categoria) {
        throw new Error('Nome e categoria são obrigatórios');
      }

      // Validar preço
      if (!validatePrice(preco)) {
        throw new Error(
          `Preço deve estar entre R$ ${apiConfig.VALIDATION.MIN_PRICE} e R$ ${apiConfig.VALIDATION.MAX_PRICE}`
        );
      }

      // Validar quantidade
      if (!validateQuantity(quantidade)) {
        throw new Error(
          `Quantidade deve estar entre ${apiConfig.VALIDATION.MIN_QUANTITY} e ${apiConfig.VALIDATION.MAX_QUANTITY}`
        );
      }

      const productData = {
        name,
        categoria,
        preco,
        quantidade,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      logger.info('Creating product');
      const response = await api.post<Product>('/', productData);
      return response.data;
    } catch (error: unknown) {
      const appError = handleError('createProduct', error);
      throw appError;
    }
  },

  /**
   * Update an existing product
   */
  updateProduct: async (id: string, data: ProductFormData): Promise<Product> => {
    try {
      // Validação de ID
      if (!id || !id.trim()) {
        throw new Error('Product ID is invalid');
      }

      // Validação de segurança
      const name = sanitizeString(data.name);
      const categoria = sanitizeString(data.categoria);
      const preco = parseFloat(data.preco);
      const quantidade = parseInt(data.quantidade, 10);

      // Verificar valores vazios
      if (!name || !categoria) {
        throw new Error('Nome e categoria são obrigatórios');
      }

      // Validar preço
      if (!validatePrice(preco)) {
        throw new Error(
          `Preço deve estar entre R$ ${apiConfig.VALIDATION.MIN_PRICE} e R$ ${apiConfig.VALIDATION.MAX_PRICE}`
        );
      }

      // Validar quantidade
      if (!validateQuantity(quantidade)) {
        throw new Error(
          `Quantidade deve estar entre ${apiConfig.VALIDATION.MIN_QUANTITY} e ${apiConfig.VALIDATION.MAX_QUANTITY}`
        );
      }

      const productData = {
        name,
        categoria,
        preco,
        quantidade,
        updatedAt: new Date().toISOString(),
      };

      logger.info(`Updating product: ${id}`);
      const response = await api.put<Product>(`/${id}`, productData);
      return response.data;
    } catch (error: unknown) {
      const appError = handleError('updateProduct', error, { id });
      throw appError;
    }
  },

  /**
   * Delete a product
   */
  deleteProduct: async (id: string): Promise<void> => {
    try {
      // Validação de ID
      if (!id || !id.trim()) {
        throw new Error('Product ID is invalid');
      }

      logger.info(`Deleting product: ${id}`);
      await api.delete(`/${id}`);
    } catch (error: unknown) {
      const appError = handleError('deleteProduct', error, { id });
      throw appError;
    }
  },
};

export default api;
