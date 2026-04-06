import { isAxiosError } from 'axios';
import { loggerConfig } from '../config/api.config';

/**
 * Tipos de erro da aplicação
 */
export enum ErrorType {
  NETWORK = 'NETWORK',
  TIMEOUT = 'TIMEOUT',
  NOT_FOUND = 'NOT_FOUND',
  VALIDATION = 'VALIDATION',
  SERVER = 'SERVER',
  UNKNOWN = 'UNKNOWN',
}

/**
 * Classe de erro estruturada
 */
export class AppError extends Error {
  constructor(
    public type: ErrorType,
    public userMessage: string,
    public technicalMessage?: string,
    public originalError?: unknown
  ) {
    super(userMessage);
    this.name = 'AppError';
  }
}

/**
 * Logger estruturado (sem dados sensíveis em produção)
 */
export const logger = {
  error: (operation: string, error: unknown, context?: any) => {
    if (!loggerConfig.shouldLogErrors) return;

    const message = error instanceof Error ? error.message : String(error);
    console.error(`[ERROR] ${operation}: ${message}`, {
      ...(loggerConfig.isDev && { context, error }),
    });
  },

  warn: (message: string, context?: any) => {
    if (!loggerConfig.isDev) return;
    console.warn(`[WARN] ${message}`, context);
  },

  info: (message: string, context?: any) => {
    if (!loggerConfig.isDev) return;
    console.info(`[INFO] ${message}`, context);
  },
};

/**
 * Identificar tipo de erro
 */
export const getErrorType = (error: unknown): ErrorType => {
  if (isAxiosError(error)) {
    const status = error.response?.status;

    if (error.code === 'ECONNABORTED') return ErrorType.TIMEOUT;
    if (error.code === 'ECONNREFUSED') return ErrorType.NETWORK;
    if (status === 404) return ErrorType.NOT_FOUND;
    if (status === 400) return ErrorType.VALIDATION;
    if (status && status >= 500) return ErrorType.SERVER;
  }

  if (error instanceof Error && error.message.includes('Network')) {
    return ErrorType.NETWORK;
  }

  return ErrorType.UNKNOWN;
};

/**
 * Converter erro em mensagem amigável ao usuário
 */
export const getErrorMessage = (error: unknown): string => {
  const type = getErrorType(error);

  const messages: Record<ErrorType, string> = {
    [ErrorType.NETWORK]: 'Verifique sua conexão com a internet',
    [ErrorType.TIMEOUT]: 'A requisição demorou muito. Tente novamente',
    [ErrorType.NOT_FOUND]: 'O recurso solicitado não foi encontrado',
    [ErrorType.VALIDATION]: 'Os dados fornecidos são inválidos',
    [ErrorType.SERVER]: 'Erro no servidor. Tente novamente mais tarde',
    [ErrorType.UNKNOWN]: 'Algo deu errado. Tente novamente',
  };

  return messages[type];
};

/**
 * Handler centralizado de erro
 */
export const handleError = (
  operation: string,
  error: unknown,
  context?: any
): AppError => {
  const type = getErrorType(error);
  const userMessage = getErrorMessage(error);
  const technicalMessage = error instanceof Error ? error.message : String(error);

  // Logar erro estruturado
  logger.error(operation, error, context);

  return new AppError(type, userMessage, technicalMessage, error);
};

/**
 * Retry automático para erros de rede
 */
export const shouldRetry = (error: unknown, attempt: number, maxAttempts: number): boolean => {
  if (attempt >= maxAttempts) return false;

  const type = getErrorType(error);
  return type === ErrorType.NETWORK || type === ErrorType.TIMEOUT;
};
