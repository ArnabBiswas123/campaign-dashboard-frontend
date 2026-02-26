import type{ 
  NavItem, 
  Platform, 
  SortOption, 
  NicheOption 
} from "../types/campaign";
import { XI, TkI, IgI, YtI } from "../components/ui/Icons";
import React from 'react';

export const NAV_ITEMS: NavItem[] = ["Campaigns", "Performance", "Earnings", "Accounts"];

export const SORT_OPTIONS: SortOption[] = ["Newest", "Oldest", "Budget High", "Budget Low"];

export const NICHE_OPTIONS: NicheOption[] = ["All Niches", "Crypto", "Finance", "Tech", "Lifestyle", "Gaming"];

export const SORT_MAP: Record<SortOption, string> = {
  Newest: "newest", 
  Oldest: "oldest",
  "Budget High": "budget_high", 
  "Budget Low": "budget_low",
};

export const PER_PAGE = 9;

export const PLATFORMS: { k: Platform; icon: React.ReactNode }[] = [
  { k: "All", icon: null },
  { k: "X", icon: React.createElement(XI, { s: 14 }) },
  { k: "TikTok", icon: React.createElement(TkI, { s: 14 }) },
  { k: "Instagram", icon: React.createElement(IgI, { s: 14 }) },
  { k: "YouTube", icon: React.createElement(YtI, { s: 14 }) },
];