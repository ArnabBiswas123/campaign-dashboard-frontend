export type NavItem = "Campaigns" | "Performance" | "Earnings" | "Accounts";
export type Platform = "All" | "X" | "TikTok" | "Instagram" | "YouTube";
export type SortOption = "Newest" | "Oldest" | "Budget High" | "Budget Low";
export type NicheOption = "All Niches" | "Crypto" | "Finance" | "Tech" | "Lifestyle" | "Gaming";

export interface Campaign {
    id: number;
    title: string;
    brand: string;
    budget: number;
    views: number;
    tags: string[];
    platforms: string[];
    budgetUsed: number;
    niche: string;
    status: string;
    createdAt: string;
}
export interface Pagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
}
export interface ApiResponse {
    success: boolean;
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
    data: Campaign[];
}