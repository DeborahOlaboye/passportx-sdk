export { PassportXError } from './types';
import { PassportXConfig, BadgeWithTemplate, BadgeTemplate, Community, PaginatedResponse, BadgeQueryOptions, QueryOptions } from './types';
export declare class PassportX {
    private client;
    private config;
    constructor(config?: PassportXConfig);
    private handleError;
    getUserBadges(address: string, options?: BadgeQueryOptions): Promise<BadgeWithTemplate[]>;
    getBadge(badgeId: string): Promise<BadgeWithTemplate>;
    getBadgeMetadata(badgeId: string): Promise<import("./types").BadgeMetadata>;
    getCommunity(idOrSlug: string): Promise<Community>;
    getCommunityBadges(communityId: string): Promise<BadgeTemplate[]>;
    getCommunityMembers(communityId: string, options?: QueryOptions): Promise<PaginatedResponse<any>>;
    listCommunities(options?: QueryOptions & {
        search?: string;
        tags?: string[];
    }): Promise<PaginatedResponse<Community>>;
    getCommunityAnalytics(communityId: string): Promise<any>;
    getCommunityLeaderboard(communityId: string, limit?: number): Promise<any[]>;
    getBadgeTemplate(templateId: string): Promise<BadgeTemplate>;
    verifyBadge(badgeId: string): Promise<boolean>;
}
//# sourceMappingURL=client.d.ts.map