/**
 * PassportX SDK Type Definitions
 * @module @passportx/sdk
 */

/**
 * Configuration options for the PassportX SDK
 */
export interface PassportXConfig {
  /**
   * Base URL for the PassportX API
   * @default "https://api.passportx.app"
   */
  apiUrl?: string;

  /**
   * Stacks network to use
   * @default "mainnet"
   */
  network?: 'mainnet' | 'testnet' | 'devnet';

  /**
   * Optional API key for authenticated requests
   */
  apiKey?: string;

  /**
   * Request timeout in milliseconds
   * @default 10000
   */
  timeout?: number;
}

/**
 * Badge category types
 */
export type BadgeCategory =
  | 'skill'
  | 'participation'
  | 'contribution'
  | 'leadership'
  | 'learning'
  | 'achievement'
  | 'milestone';

/**
 * Badge metadata information
 */
export interface BadgeMetadata {
  /** Badge level (1-5) */
  level: number;

  /** Badge category */
  category: BadgeCategory;

  /** Timestamp when badge was issued */
  timestamp: number;
}

/**
 * Badge template information
 */
export interface BadgeTemplate {
  /** Unique template ID */
  id: string;

  /** Template name */
  name: string;

  /** Template description */
  description: string;

  /** Badge category */
  category: BadgeCategory;

  /** Badge level (1-5) */
  level: number;

  /** Icon or emoji representing the badge */
  icon?: string;

  /** Requirements to earn this badge */
  requirements?: string;

  /** Community ID this template belongs to */
  community: string;

  /** Address of template creator */
  creator: string;

  /** Whether template is active */
  isActive: boolean;

  /** Template creation date */
  createdAt: Date;
}

/**
 * Issued badge information
 */
export interface Badge {
  /** Unique badge ID */
  id: string;

  /** Template this badge was issued from */
  templateId: string;

  /** Stacks address of badge owner */
  owner: string;

  /** Stacks address of badge issuer */
  issuer: string;

  /** Community ID */
  community: string;

  /** NFT token ID (if minted on-chain) */
  tokenId?: number;

  /** Stacks transaction ID */
  transactionId?: string;

  /** Date badge was issued */
  issuedAt: Date;

  /** Badge metadata */
  metadata: BadgeMetadata;
}

/**
 * Extended badge with template information
 */
export interface BadgeWithTemplate extends Badge {
  /** Template details */
  template: BadgeTemplate;
}
