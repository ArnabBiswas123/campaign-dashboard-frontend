import type { FC, SVGProps } from "react";


interface IconProps extends SVGProps<SVGSVGElement> {
  s?: number; 
}


import xSrc from "../../assets/X.svg";
import igSrc from "../../assets/instagram.svg";
import ytSrc from "../../assets/youtube.svg";
import tkSrc from "../../assets/twitter.svg";
import copySrc from "../../assets/copy.svg";
import shareSrc from "../../assets/share.svg";

export const XI = () => <img src={xSrc} alt="X" width={14} height={13} />;
export const IgI = () => <img src={igSrc} alt="Instagram" width={15} height={15} />;
export const YtI = () => <img src={ytSrc} alt="YouTube" width={15} height={15} />;
export const TkI = () => <img src={tkSrc} alt="TikTok" width={14} height={14} />;
export const CopyI = () => <img src={copySrc} alt="Copy" width={19} height={19} />;
export const ShareI = () => <img src={shareSrc} alt="Share" width={19} height={19} />;

// export const XI: FC<IconProps> = ({ s = 14, ...props }) => (
//   <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" {...props}>
//     <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
//   </svg>
// );

// export const TkI: FC<IconProps> = ({ s = 14, ...props }) => (
//   <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" {...props}>
//     <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
//   </svg>
// );

// export const IgI: FC<IconProps> = ({ s = 14, ...props }) => (
//   <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" {...props}>
//     <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
//   </svg>
// );

// export const YtI: FC<IconProps> = ({ s = 14, ...props }) => (
//   <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" {...props}>
//     <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
//   </svg>
// );



export const SearchI: FC<IconProps> = ({ s = 14, ...props }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" {...props}>
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export const FunnelI: FC<IconProps> = ({ s = 13, ...props }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

export const ChevI: FC<IconProps> = ({ s = 11, ...props }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export const SunI: FC<IconProps> = ({ s = 15, ...props }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

export const MoonI: FC<IconProps> = ({ s = 15, ...props }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export const ChevLI: FC<IconProps> = ({ s = 16, ...props }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
);


export const ChevRI: FC<IconProps> = ({ s = 16, ...props }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

// Copy Icon
// export const CopyI: FC<IconProps> = ({ s = 14, ...props }) => (
//   <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
//     <rect x="9" y="9" width="13" height="13" rx="2" />
//     <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
//   </svg>
// );

// export const ShareI: FC<IconProps> = ({ s = 14, ...props }) => (
//   <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
//     <circle cx="18" cy="5" r="3" />
//     <circle cx="6" cy="12" r="3" />
//     <circle cx="18" cy="19" r="3" />
//     <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
//     <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
//   </svg>
// );

export const MenuI: FC<IconProps> = ({ s = 18, ...props }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

export const CloseI: FC<IconProps> = ({ s = 18, ...props }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);