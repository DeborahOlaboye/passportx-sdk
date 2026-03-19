"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PassportX = exports.PassportXError = void 0;
const axios_1 = __importDefault(require("axios"));
var types_1 = require("./types");
Object.defineProperty(exports, "PassportXError", { enumerable: true, get: function () { return types_1.PassportXError; } });
const types_2 = require("./types");
class PassportX {
    constructor(config = {}) {
        this.config = {
            apiUrl: config.apiUrl || 'https://api.passportx.app',
            network: config.network || 'mainnet',
            apiKey: config.apiKey || '',
            timeout: config.timeout || 10000,
        };
        this.client = axios_1.default.create({
            baseURL: this.config.apiUrl,
            timeout: this.config.timeout,
            headers: {
                'Content-Type': 'application/json',
                ...(this.config.apiKey && { 'X-API-Key': this.config.apiKey }),
            },
        });
        this.client.interceptors.response.use((response) => response, (error) => {
            throw this.handleError(error);
        });
    }
    handleError(error) {
        if (error.response) {
            const data = error.response.data;
            return new types_2.PassportXError(data.message || 'API request failed', data.code, error.response.status, data);
        }
        else if (error.request) {
            return new types_2.PassportXError('No response from server', 'NO_RESPONSE', undefined, error.request);
        }
        else {
            return new types_2.PassportXError(error.message, 'REQUEST_ERROR');
        }
    }
    async getUserBadges(address, options = {}) {
        const params = new URLSearchParams();
        if (options.limit)
            params.append('limit', options.limit.toString());
        if (options.offset)
            params.append('offset', options.offset.toString());
        if (options.category)
            params.append('category', options.category);
        if (options.level)
            params.append('level', options.level.toString());
        if (options.communityId)
            params.append('communityId', options.communityId);
        const response = await this.client.get(`/api/users/${address}/badges?${params.toString()}`);
        return response.data;
    }
    async getBadge(badgeId) {
        const response = await this.client.get(`/api/badges/${badgeId}`);
        return response.data;
    }
    async getBadgeMetadata(badgeId) {
        const badge = await this.getBadge(badgeId);
        return badge.metadata;
    }
    async getCommunity(idOrSlug) {
        const response = await this.client.get(`/api/communities/${idOrSlug}`);
        return response.data.data;
    }
    async getCommunityBadges(communityId) {
        const response = await this.client.get(`/api/badges/templates/community/${communityId}`);
        return response.data;
    }
    async getCommunityMembers(communityId, options = {}) {
        const params = new URLSearchParams();
        if (options.limit)
            params.append('limit', options.limit.toString());
        if (options.offset)
            params.append('offset', options.offset.toString());
        const response = await this.client.get(`/api/communities/${communityId}/members?${params.toString()}`);
        return response.data.data;
    }
    async listCommunities(options = {}) {
        const params = new URLSearchParams();
        if (options.limit)
            params.append('limit', options.limit.toString());
        if (options.offset)
            params.append('offset', options.offset.toString());
        if (options.search)
            params.append('search', options.search);
        if (options.tags)
            params.append('tags', options.tags.join(','));
        const response = await this.client.get(`/api/communities?${params.toString()}`);
        return response.data.data;
    }
    async getCommunityAnalytics(communityId) {
        const response = await this.client.get(`/api/communities/${communityId}/analytics`);
        return response.data.data;
    }
    async getCommunityLeaderboard(communityId, limit = 10) {
        const response = await this.client.get(`/api/communities/${communityId}/leaderboard?limit=${limit}`);
        return response.data.data;
    }
    async getBadgeTemplate(templateId) {
        const response = await this.client.get(`/api/badges/templates/${templateId}`);
        return response.data;
    }
    async verifyBadge(badgeId) {
        try {
            await this.getBadge(badgeId);
            return true;
        }
        catch (error) {
            if (error instanceof types_2.PassportXError && error.statusCode === 404) {
                return false;
            }
            throw error;
        }
    }
}
exports.PassportX = PassportX;
//# sourceMappingURL=client.js.map