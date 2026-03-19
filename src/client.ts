/**
 * PassportX SDK Client
 * @module @passportx/sdk
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
export { PassportXError } from './types';
import {
  PassportXConfig,
  BadgeWithTemplate,
  BadgeTemplate,
  Community,
  PaginatedResponse,
  ApiResponse,
  BadgeQueryOptions,
  QueryOptions,
  PassportXError,
} from './types';

/**
 * Main PassportX SDK Client
 *
 * @example
 * ```typescript
 * import { PassportX } from '@passportx/sdk';
 *
 * const client = new PassportX({
 *   apiUrl: 'https://api.passportx.app',
 *   network: 'mainnet'
 * });
 *
 * // Get user badges
 * const badges = await client.getUserBadges('ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM');
 * ```
 */
export class PassportX {
  private client: AxiosInstance;
  private config: Required<PassportXConfig>;

  /**
   * Create a new PassportX SDK instance
   *
   * @param config - Configuration options
   */
  constructor(config: PassportXConfig = {}) {
    this.config = {
      apiUrl: config.apiUrl || 'https://api.passportx.app',
      network: config.network || 'mainnet',
      apiKey: config.apiKey || '',
      timeout: config.timeout || 10000,
    };

    this.client = axios.create({
      baseURL: this.config.apiUrl,
      timeout: this.config.timeout,
      headers: {
        'Content-Type': 'application/json',
        ...(this.config.apiKey && { 'X-API-Key': this.config.apiKey }),
      },
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        throw this.handleError(error);
      }
    );
  }

  /**
   * Handle API errors
   */
  private handleError(error: AxiosError): PassportXError {
    if (error.response) {
      const data = error.response.data as any;
      return new PassportXError(
        data.message || 'API request failed',
        data.code,
        error.response.status,
        data
      );
    } else if (error.request) {
      return new PassportXError(
        'No response from server',
        'NO_RESPONSE',
        undefined,
        error.request
      );
    } else {
      return new PassportXError(error.message, 'REQUEST_ERROR');
    }
  }
}
