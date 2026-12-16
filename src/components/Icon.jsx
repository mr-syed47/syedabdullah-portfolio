import { ICONS } from "../data/icons.js";
const LINE = {
  mail: "M4 6h16v12H4z M4 7l8 6 8-6",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  external: "M14 4h6v6 M20 4l-9 9 M18 14v5H5V6h5",
  play: "M8 5v14l11-7z",
  agents: "M12 3v3 M8 8h8a3 3 0 013 3v4a3 3 0 01-3 3H8a3 3 0 01-3-3v-4a3 3 0 013-3z M9.5 13h.01 M14.5 13h.01 M3 13h2 M19 13h2",
  voice: "M12 3a3 3 0 013 3v6a3 3 0 01-6 0V6a3 3 0 013-3z M5 11a7 7 0 0014 0 M12 18v3",
  avatars: "M12 12a4 4 0 100-8 4 4 0 000 8z M4 21a8 8 0 0116 0",
  film: "M4 5h16v14H4z M4 9h16 M4 15h16 M8 5v4 M12 5v4 M16 5v4 M8 15v4 M12 15v4 M16 15v4",
  cap: "M2 9l10-5 10 5-10 5z M6 11v5c3 2 9 2 12 0v-5",
  award: "M12 15a6 6 0 100-12 6 6 0 000 12z M8.5 14l-1.5 7 5-3 5 3-1.5-7",
  image: "M4 5h16v14H4z M4 16l5-5 4 4 3-3 4 4 M15 9h.01",
  copy: "M9 9h11v11H9z M5 15H4V4h11v1",
};
export default function Icon({ name, size = 18, className = "" }) {
  const brand = ICONS[name];
  if (brand) return <svg className={className} width={size} height={size} viewBox={brand.viewBox} fill="currentColor" aria-hidden><path d={brand.d} /></svg>;
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={LINE[name]} /></svg>;
}
