import { useQuery, keepPreviousData } from "@tanstack/react-query";
import type { Platform, SortOption, NicheOption, ApiResponse } from "../types/campaign";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export const useCampaigns = (params: {
  search: string;
  niche: NicheOption;
  platform: Platform;
  sort: SortOption;
  page: number;
}) => {
  return useQuery({
    queryKey: ["campaigns", params],
    queryFn: async (): Promise<ApiResponse> => {
      const qs = new URLSearchParams({
        search: params.search,
        niche: params.niche !== "All Niches" ? params.niche : "",
        platform: params.platform !== "All" ? params.platform : "",
        sort: params.sort.toLowerCase().replace(" ", "_"),
        page: String(params.page),
        limit: "9",
      });

      const res = await fetch(`${BASE_URL}/api/v1/campaign/getcampaigns?${qs}`);
      if (!res.ok) throw new Error("Network error");
      return res.json();
    },
    placeholderData: keepPreviousData,
    staleTime:  4 * 60 * 1000,
  });
};