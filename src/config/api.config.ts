/**
 * API Configuration
 * Para um app de DESAFIO/DEMO, a URL do MockAPI está configurada aqui
 * Em produção, usar variáveis de ambiente (veja .env.example)
 */

const API_URL = 'https://69d3f8cf336103955f8fe198.mockapi.io/Inventario/Produtos';
const ENV = process.env.EXPO_PUBLIC_ENV || 'development';

export const apiConfig = {
  API_URL: API_URL || 'https://api.example.com',
  IS_DEV: ENV === 'development',
  IS_PROD: ENV === 'production',

  // Timeouts e retry config
  TIMEOUT_MS: 15000,
  MAX_RETRIES: 2,

  // Validação de dados
  VALIDATION: {
    MAX_STRING_LENGTH: 255,
    MAX_PRICE: 1_000_000,
    MAX_QUANTITY: 1_000_000,
    MIN_PRICE: 0,
    MIN_QUANTITY: 0,
  },

  // Cache config
  CACHE: {
    PRODUCTS_STALE_TIME: 5 * 60 * 1000, // 5 minutos
    PRODUCTS_RETRY: 2,
  },
} as const;

export const loggerConfig = {
  // Em produção, nunca logar dados sensíveis
  isDev: ENV === 'development',
  shouldLogApiDetails: ENV === 'development',
  shouldLogErrors: true,
};
