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

  /**
   * Get all badges for a specific user
   *
   * @param address - Stacks address of the user
   * @param options - Query options for filtering and pagination
   * @returns Array of badges owned by the user
   */
  async getUserBadges(
    address: string,
    options: BadgeQueryOptions = {}
  ): Promise<BadgeWithTemplate[]> {
    const params = new URLSearchParams();

    if (options.limit) params.append('limit', options.limit.toString());
    if (options.offset) params.append('offset', options.offset.toString());
    if (options.category) params.append('category', options.category);
    if (options.level) params.append('level', options.level.toString());
    if (options.communityId) params.append('communityId', options.communityId);

    const response = await this.client.get<BadgeWithTemplate[]>(
      `/api/users/${address}/badges?${params.toString()}`
    );

    return response.data;
  }

  /**
   * Get detailed information about a specific badge
   *
   * @param badgeId - Unique badge ID
   * @returns Badge information with template details
   */
  async getBadge(badgeId: string): Promise<BadgeWithTemplate> {
    const response = await this.client.get<BadgeWithTemplate>(
      `/api/badges/${badgeId}`
    );
    return response.data;
  }

  /**
   * Get metadata for a specific badge
   *
   * @param badgeId - Unique badge ID
   * @returns Badge metadata including level, category, and timestamp
   */
  async getBadgeMetadata(badgeId: string) {
    const badge = await this.getBadge(badgeId);
    return badge.metadata;
  }

  /**
   * Get a specific badge template
   *
   * @param templateId - Template ID
   * @returns Badge template information
   */
  async getBadgeTemplate(templateId: string): Promise<BadgeTemplate> {
    const response = await this.client.get<BadgeTemplate>(
      `/api/badges/templates/${templateId}`
    );
    return response.data;
  }

  /**
   * Verify a badge exists and is valid
   *
   * @param badgeId - Badge ID to verify
   * @returns Whether the badge is valid
   */
  async verifyBadge(badgeId: string): Promise<boolean> {
    try {
      await this.getBadge(badgeId);
      return true;
    } catch (error) {
      if (error instanceof PassportXError && error.statusCode === 404) {
        return false;
      }
      throw error;
    }
  }

  /**
   * Get information about a community
   *
   * @param idOrSlug - Community ID or slug
   * @returns Community information
   */
  async getCommunity(idOrSlug: string): Promise<Community> {
    const response = await this.client.get<ApiResponse<Community>>(
      `/api/communities/${idOrSlug}`
    );
    return response.data.data!;
  }

  /**
   * Get all badge templates for a community
   *
   * @param communityId - Community ID
   * @returns Array of badge templates
   */
  async getCommunityBadges(communityId: string): Promise<BadgeTemplate[]> {
    const response = await this.client.get<BadgeTemplate[]>(
      `/api/badges/templates/community/${communityId}`
    );
    return response.data;
  }

  /**
   * Get community members
   *
   * @param communityId - Community ID
   * @param options - Query options for pagination
   * @returns Paginated list of community members
   */
  async getCommunityMembers(
    communityId: string,
    options: QueryOptions = {}
  ): Promise<PaginatedResponse<any>> {
    const params = new URLSearchParams();

    if (options.limit) params.append('limit', options.limit.toString());
    if (options.offset) params.append('offset', options.offset.toString());

    const response = await this.client.get<ApiResponse<PaginatedResponse<any>>>(
      `/api/communities/${communityId}/members?${params.toString()}`
    );

    return response.data.data!;
  }

  /**
   * List all public communities
   *
   * @param options - Query options for filtering and pagination
   * @returns Paginated list of communities
   */
  async listCommunities(
    options: QueryOptions & { search?: string; tags?: string[] } = {}
  ): Promise<PaginatedResponse<Community>> {
    const params = new URLSearchParams();

    if (options.limit) params.append('limit', options.limit.toString());
    if (options.offset) params.append('offset', options.offset.toString());
    if (options.search) params.append('search', options.search);
    if (options.tags) params.append('tags', options.tags.join(','));

    const response = await this.client.get<
      ApiResponse<PaginatedResponse<Community>>
    >(`/api/communities?${params.toString()}`);

    return response.data.data!;
  }

  /**
   * Get community analytics
   *
   * @param communityId - Community ID
   * @returns Community analytics data
   */
  async getCommunityAnalytics(communityId: string): Promise<any> {
    const response = await this.client.get<ApiResponse<any>>(
      `/api/communities/${communityId}/analytics`
    );
    return response.data.data!;
  }

  /**
   * Get community leaderboard
   *
   * @param communityId - Community ID
   * @param limit - Number of top users to return
   * @returns Array of top badge earners
   */
  async getCommunityLeaderboard(
    communityId: string,
    limit = 10
  ): Promise<any[]> {
    const response = await this.client.get<ApiResponse<any[]>>(
      `/api/communities/${communityId}/leaderboard?limit=${limit}`
    );
    return response.data.data!;
  }
}
