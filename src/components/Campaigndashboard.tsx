import { useState, useEffect, useRef, type FC, type CSSProperties } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import logo from '../assets/logo.png'

import type { NavItem, Platform, SortOption, NicheOption, ApiResponse } from "../types/campaign";
import { NAV_ITEMS, PLATFORMS, SORT_OPTIONS, NICHE_OPTIONS, SORT_MAP, PER_PAGE } from "../constants/campaign";
import { SunI, MoonI, MenuI, CloseI, FunnelI, ChevI } from "../components/ui/Icons";
import { CampaignCard } from "../components/Campaign/CampaignCard";
import { PaginationBar } from "../components/Campaign/PaginationBar";
import { Skeleton, EmptyState, ErrorState } from "../components/Campaign/States";
import { useDebounce } from "../hooks/useDebounce";

const BASE_URL = import.meta.env.VITE_BACKEND_URL as string;

async function fetchCampaigns(params: {
  search: string;
  niche: NicheOption;
  platform: Platform;
  sort: SortOption;
  page: number;
}): Promise<ApiResponse> {
  const qs = new URLSearchParams();
  if (params.search) qs.set("search", params.search);
  if (params.niche !== "All Niches") qs.set("niche", params.niche);
  if (params.platform !== "All") qs.set("platform", params.platform);
  qs.set("sort", SORT_MAP[params.sort]);
  qs.set("page", String(params.page));
  qs.set("limit", String(PER_PAGE));

  const res = await fetch(`${BASE_URL}api/v1/campaign/getcampaigns?${qs}`);
  if (!res.ok) throw new Error(`Server error ${res.status}`);

  const json: ApiResponse = await res.json();
  if (!json.success) throw new Error("API failed to return data");
  return json;
}

const CampaignDashboard: FC = () => {
  const [dark, setDark] = useState(true);
  const [nav, setNav] = useState<NavItem>("Campaigns");
  const [mobileMenu, setMobileMenu] = useState(false);

  const [search, setSearch] = useState("");
  const [platform, setPlatform] = useState<Platform>("All");
  const [sort, setSort] = useState<SortOption>("Newest");
  const [niche, setNiche] = useState<NicheOption>("All Niches");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 400);

  const isFirst = useRef(true);
  useEffect(() => {
    if (isFirst.current) { isFirst.current = false; return; }
    setPage(1);
  }, [debouncedSearch, platform, sort, niche]);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["campaigns", debouncedSearch, niche, platform, sort, page],
    queryFn: () => fetchCampaigns({ search: debouncedSearch, niche, platform, sort, page }),
    placeholderData: keepPreviousData,
    staleTime: 4 * 60 * 1000,
    retry: 2,
  });

  const campaigns = data?.data ?? [];
  const pagination = data?.pagination ?? null;

  const d = dark;

  // ── Figma exact colors ──
  // Background: #000000
  // Navbar bg: #111111, border: #1d1d1d
  // Input bg: #141414, border: #252525
  // Button bg: #161616, border: #2b2b2b
  const colors = {
    bg:        d ? "#000000" : "#f0f0f2",
    navBg:     d ? "#111111" : "#ffffff",
    navBrd:    d ? "#1d1d1d" : "#e5e7eb",
    navC:      d ? "#9ca3af" : "#6b7280",
    logoC:     d ? "#ffffff" : "#111827",
    inBg:      d ? "#141414" : "#ffffff",
    inBrd:     d ? "#252525" : "#d1d5db",
    btnBg:     d ? "#161616" : "#ffffff",
    btnBrd:    d ? "#2b2b2b" : "#d1d5db",
    btnC:      d ? "#9ca3af" : "#6b7280",
    textMain:  d ? "#ffffff" : "#374151",
    inputC:    d ? "#e5e7eb" : "#111827",
    subText:   d ? "#9ca3af" : "#6b7280",
  };

  // Platform filter button style
  const platBtnStyle = (k: Platform): CSSProperties => {
    const active = platform === k;
    return {
      height: 38,
      minWidth: 38,
      padding: k === "All" ? "0 16px" : "0 10px",
      background: active ? "#dc2626" : colors.btnBg,
      border: `1px solid ${active ? "#dc2626" : colors.btnBrd}`,
      color: active ? "#fff" : colors.btnC,
      borderRadius: 8,
      fontSize: 13,
      fontWeight: active ? 600 : 500,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 5,
      transition: "all 0.15s",
      fontFamily: "Ebrima, sans-serif",
      flexShrink: 0,
    };
  };

  return (
    <>
      <style>{`
        @font-face {
          font-family: 'Ebrima';
          src: local('Ebrima');
        }
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body {
          font-family: Ebrima, sans-serif;
          overflow-x: hidden;
          background: ${d ? "#000000" : "#f0f0f2"};
        }

        /* Progress bar animation */
        @keyframes progressBar { from { width: 0% } to { width: 100% } }

        /* Card fade-up */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer { 0%,100%{opacity:1} 50%{opacity:0.42} }

        .fu { animation: fadeUp 0.3s ease both; }
        .mob-menu { animation: slideDown 0.2s ease both; }

        /* Inputs & selects — Ebrima font */
        input, select, button { font-family: Ebrima, sans-serif; }

        /* Search input placeholder */
        input::placeholder { color: ${d ? "#4b5563" : "#9ca3af"}; font-family: Ebrima, sans-serif; }

        /* Select option bg */
        select option {
          background: ${d ? "#1a1a1a" : "#ffffff"};
          color: ${d ? "#e5e7eb" : "#111827"};
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        div::-webkit-scrollbar { display: none; }

        /* Focus ring removal */
        input:focus, select:focus, button:focus { outline: none; }

        /* Input hover border */
        input:focus {
          border-color: ${d ? "#3f3f3f" : "#9ca3af"} !important;
        }

        /* Responsive grid */
        @media (max-width: 860px) {
          #campGrid { grid-template-columns: repeat(2, 1fr) !important; }
        }

        /* Search row: on small screens, search full width row 1, filters wrap to row 2 */
        @media (max-width: 700px) {
          #searchInput {
            flex: 1 1 100% !important;
            min-width: 100% !important;
          }
          #filterGroup {
            flex: 1 1 100% !important;
            width: 100% !important;
            overflow-x: auto !important;
          }
        }

        @media (max-width: 560px) {
          #campGrid        { grid-template-columns: 1fr !important; }
          #deskNav         { display: none !important; }
          #menuBtn         { display: flex !important; }
          #userName        { display: none !important; }
          #filterLabel     { display: none !important; }
        }
      `}</style>

      <div style={{ minHeight: "100vh", background: colors.bg, transition: "background 0.3s" }}>

        {/* ── NAVBAR ── */}
        <nav style={{
          background: colors.navBg,
          borderBottom: `1px solid ${colors.navBrd}`,
          position: "sticky",
          top: 0,
          zIndex: 200,
        }}>
          <div style={{
            height: 64,
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            maxWidth: 1300,
            margin: "0 auto",
            width: "100%",
          }}>

            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center" }}>
              <img src={logo} alt="SEED✳RAIL" style={{ width: 89, height: 41 }} />
            </div>

            {/* Center nav — Figma: Campaigns pill is red, others plain text */}
            <div id="deskNav" style={{
              display: "flex",
              gap: 0,
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              alignItems: "center",
            }}>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  onClick={() => setNav(item)}
                  style={{
                    padding: "8px 22px",
                    background: item === nav ? "#dc2626" : "transparent",
                    color: item === nav ? "#ffffff" : "#9ca3af",
                    border: "none",
                    borderRadius: 8,
                    fontSize: 15,
                    fontWeight: item === nav ? 600 : 400,
                    cursor: "pointer",
                    fontFamily: "Ebrima, sans-serif",
                    letterSpacing: "0em",
                    transition: "all 0.15s",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Right side */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>

              {/* Dark/light toggle */}
              <button
                onClick={() => setDark(!dark)}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: d ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)",
                  border: `1px solid ${colors.navBrd}`,
                  color: d ? "#fbbf24" : "#6b7280",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {d ? <SunI /> : <MoonI />}
              </button>

              {/* User pill — Figma: avatar circle + name + chevron */}
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 10px 4px 5px",
                background: d ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.05)",
                border: `1px solid ${colors.navBrd}`,
                borderRadius: 8,
                cursor: "pointer",
              }}>
                {/* Avatar */}
                <div style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#dc2626,#f97316)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 9,
                  color: "#fff",
                  fontWeight: 800,
                  fontFamily: "Ebrima, sans-serif",
                  flexShrink: 0,
                }}>
                  JD
                </div>
                <span
                  id="userName"
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: d ? "#e5e7eb" : "#374151",
                    fontFamily: "Ebrima, sans-serif",
                  }}
                >
                  Johny Dep
                </span>
                <ChevI />
              </div>

              {/* Mobile hamburger */}
              <button
                id="menuBtn"
                onClick={() => setMobileMenu(!mobileMenu)}
                style={{
                  display: "none",
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: d ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)",
                  border: `1px solid ${colors.navBrd}`,
                  color: colors.inputC,
                  cursor: "pointer",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {mobileMenu ? <CloseI /> : <MenuI />}
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          {mobileMenu && (
            <div
              className="mob-menu"
              style={{
                background: colors.navBg,
                borderTop: `1px solid ${colors.navBrd}`,
                padding: "8px 16px 12px",
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              {NAV_ITEMS.map((item) => (
                <button
                  key={item}
                  onClick={() => { setNav(item); setMobileMenu(false); }}
                  style={{
                    padding: "10px 14px",
                    textAlign: "left",
                    background: item === nav ? "#dc2626" : "transparent",
                    color: item === nav ? "#fff" : colors.navC,
                    border: "none",
                    borderRadius: 8,
                    fontSize: 14,
                    fontFamily: "Ebrima, sans-serif",
                    cursor: "pointer",
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </nav>

        {/* ── MAIN CONTENT ── */}
        <main style={{ padding: "28px 24px", maxWidth: 1300, margin: "0 auto", width: "100%" }}>

          {/* Fetching progress bar */}
          {isFetching && !isLoading && (
            <div style={{
              height: 2,
              marginBottom: 14,
              borderRadius: 99,
              background: "linear-gradient(90deg,#dc2626,#f87171)",
              animation: "progressBar 1.2s ease-in-out infinite alternate",
            }} />
          )}

          {/* Page title — Figma: white, Ebrima */}
          <p style={{
            fontSize: 14,
            fontWeight: 400,
            color: colors.textMain,
            marginBottom: 20,
            marginTop: 8,
            fontFamily: "Ebrima, sans-serif",
          }}>
            Browse and Participate in Campaigns
          </p>

          {/* ── SEARCH + FILTER + PLATFORM ROW ── */}
          {/* On small screens: search takes full width row 1, filters wrap to row 2 */}
          <div
            id="searchRow"
            style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 44, flexWrap: "wrap" }}
          >
            {/* Search box — Figma: no search icon, just placeholder text */}
            <div id="searchInput" style={{ flex: "1 1 300px" }}>
              <input
                type="text"
                placeholder="Search Campaigns...."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: "100%",
                  height: 40,
                  padding: "0 14px",
                  background: colors.inBg,
                  border: `1px solid ${colors.inBrd}`,
                  borderRadius: 8,
                  color: colors.inputC,
                  fontSize: 13,
                  fontFamily: "Ebrima, sans-serif",
                  transition: "border-color 0.15s",
                }}
              />
            </div>

            {/* Filter + platform group — wraps to new line on small screens */}
            <div
              id="filterGroup"
              style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "nowrap", flex: "0 1 auto" }}
            >
              {/* Filter button */}
              <button style={{
                height: 40,
                padding: "0 14px",
                background: colors.btnBg,
                border: `1px solid ${colors.btnBrd}`,
                color: colors.btnC,
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                gap: 6,
                cursor: "pointer",
                fontSize: 13,
                fontFamily: "Ebrima, sans-serif",
                flexShrink: 0,
              }}>
                <span style={{ color: "#dc2626", display: "flex" }}><FunnelI /></span>
                <span id="filterLabel" style={{ fontFamily: "Ebrima, sans-serif" }}>Filter</span>
              </button>

              {/* Platform toggle buttons */}
              <div style={{ display: "flex", gap: 6 }}>
                {PLATFORMS.map(({ k, icon }) => (
                  <button key={k} onClick={() => setPlatform(k)} style={platBtnStyle(k)}>
                    {icon}
                    {k === "All" && "All"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── SORT + NICHE DROPDOWNS ── */}
          <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
            {([
              ["sort",  SORT_OPTIONS,  sort,  setSort],
              ["niche", NICHE_OPTIONS, niche, setNiche],
            ] as const).map(([key, opts, val, fn]) => (
              <div key={key} style={{ position: "relative", flex: "1 1 140px", maxWidth: 200 }}>
                <select
                  value={val as string}
                  onChange={(e) => fn(e.target.value as any)}
                  style={{
                    appearance: "none",
                    width: "100%",
                    height: 38,
                    padding: "0 28px 0 12px",
                    background: colors.btnBg,
                    color: colors.inputC,
                    border: `1px solid ${colors.btnBrd}`,
                    borderRadius: 8,
                    cursor: "pointer",
                    fontSize: 13,
                    fontFamily: "Ebrima, sans-serif",
                  }}
                >
                  {opts.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
                {/* Red chevron */}
                <div style={{
                  position: "absolute",
                  right: 9,
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                  color: "#dc2626",
                  display: "flex",
                  alignItems: "center",
                }}>
                  <ChevI />
                </div>
              </div>
            ))}
          </div>

          {/* ── CAMPAIGN GRID ── */}
          <div
            id="campGrid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 20,
            }}
          >
            {isLoading ? (
              Array.from({ length: PER_PAGE }).map((_, i) => <Skeleton key={i} dark={d} />)
            ) : isError ? (
              <ErrorState dark={d} message={(error as Error).message} onRetry={() => refetch()} />
            ) : campaigns.length === 0 ? (
              <EmptyState dark={d} />
            ) : (
              campaigns.map((c, i) => (
                <div key={c.id} className="fu" style={{ animationDelay: `${i * 0.04}s` }}>
                  <CampaignCard c={c} d={d} />
                </div>
              ))
            )}
          </div>

          {/* ── PAGINATION ── */}
          {!isLoading && !isError && pagination && pagination.totalPages > 1 && (
            <PaginationBar dark={d} pagination={pagination} onChange={setPage} />
          )}

        </main>
      </div>
    </>
  );
};

export default CampaignDashboard;