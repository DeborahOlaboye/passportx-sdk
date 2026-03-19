export interface PassportXConfig {
    apiUrl?: string;
    network?: 'mainnet' | 'testnet' | 'devnet';
    apiKey?: string;
    timeout?: number;
}
export type BadgeCategory = 'skill' | 'participation' | 'contribution' | 'leadership' | 'learning' | 'achievement' | 'milestone';
export interface BadgeMetadata {
    level: number;
    category: BadgeCategory;
    timestamp: number;
}
export interface BadgeTemplate {
    id: string;
    name: string;
    description: string;
    category: BadgeCategory;
    level: number;
    icon?: string;
    requirements?: string;
    community: string;
    creator: string;
    isActive: boolean;
    createdAt: Date;
}
export interface Badge {
    id: string;
    templateId: string;
    owner: string;
    issuer: string;
    community: string;
    tokenId?: number;
    transactionId?: string;
    issuedAt: Date;
    metadata: BadgeMetadata;
}
export interface BadgeWithTemplate extends Badge {
    template: BadgeTemplate;
}
export interface CommunityTheme {
    primaryColor: string;
    secondaryColor: string;
    backgroundColor: string;
    textColor: string;
    borderRadius: string;
    logo?: {
        url: string;
        width?: number;
        height?: number;
    };
    bannerImage?: {
        url: string;
        width?: number;
        height?: number;
    };
}
export interface Community {
    id: string;
    name: string;
    slug: string;
    description: string;
    about?: string;
    website?: string;
    admins: string[];
    theme: CommunityTheme;
    socialLinks?: {
        twitter?: string;
        discord?: string;
        telegram?: string;
        github?: string;
        linkedin?: string;
    };
    memberCount: number;
    badgeTemplates: string[];
    isPublic: boolean;
    isActive: boolean;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}
export interface Pagination {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
}
export interface PaginatedResponse<T> {
    data: T[];
    pagination: Pagination;
}
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
}
export interface QueryOptions {
    limit?: number;
    offset?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
export interface BadgeQueryOptions extends QueryOptions {
    category?: BadgeCategory;
    level?: number;
    communityId?: string;
}
export declare class PassportXError extends Error {
    code?: string | undefined;
    statusCode?: number | undefined;
    details?: any | undefined;
    constructor(message: string, code?: string | undefined, statusCode?: number | undefined, details?: any | undefined);
}
//# sourceMappingURL=types.d.ts.map