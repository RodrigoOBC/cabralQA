import type { CSSProperties } from "react";

type IconName = "arrow" | "external" | "folder" | "code" | "mail" | "bookmark" | "medium" | "devto" | "back" | "check" | "copy" | "github" | "linkedin" | "download";
const paths: Record<IconName, React.ReactNode> = {
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  back: <><path d="M19 12H5m6-6-6 6 6 6" /></>,
  external: <><path d="M14 3h7v7m0-7L10 14" /><path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" /></>,
  folder: <path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />,
  code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  bookmark: <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4Z" />,
  medium: <g fill="currentColor" stroke="none"><circle cx="6.7" cy="12" r="6.7" /><ellipse cx="17" cy="12" rx="3.3" ry="6.3" /><ellipse cx="22.6" cy="12" rx="1.2" ry="5.7" /></g>,
  devto: <><rect x="1" y="3" width="22" height="18" rx="3" /><path d="M4 8.5h1.5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H4zM13.5 8.5H10v7h3.5M10 12h3M16 8.5l2 7 2-7" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  copy: <><rect x="8" y="8" width="12" height="13" rx="2" /><path d="M16 8V3H3v13h5" /></>,
  github: <><path d="M9 19c-4.3 1.3-4.3-2-6-2m12 5v-3.4a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.3a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5S17.4 2.7 15 4.3a13.3 13.3 0 0 0-6 0C6.6 2.7 5.5 3 5.5 3a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 4 10c0 4.9 3 6 5.8 6.3A3 3 0 0 0 9 18.6V22" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7m0-10v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4" /></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></>,
};

export function Icon({ name, size = 20, style }: { name: IconName; size?: number; style?: CSSProperties }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>{paths[name]}</svg>;
}
