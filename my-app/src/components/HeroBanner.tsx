import type { TabId } from "../types/rdr2Types";

interface HeroBannerProps {
  activeTab: TabId;
}

export default function HeroBanner({ activeTab }: HeroBannerProps) {
  const content: Record<TabId, { icon: string; title: string; sub: string }> = {
    characters: { icon: "🤠", title: "CHARACTERS", sub: "— Outlaws, Drifters & Legends —" },
    locations:  { icon: "🗺️", title: "LOCATIONS",  sub: "— Across the Frontier —" },
    gang:       { icon: "🤝", title: "THE GANG",   sub: "— Van der Linde's Family —" },
    about:      { icon: "🌅", title: "THE WEST",   sub: "— A Dying Way of Life —" },
  };
  const c = content[activeTab];

  return (
    <div style={{ background: "linear-gradient(180deg, #150900 0%, transparent 100%)", textAlign: "center", padding: "40px 24px 28px", borderBottom: "1px solid #2a1500" }}>
      <div style={{ fontSize: "44px", marginBottom: "10px", filter: "drop-shadow(0 0 14px rgba(201,168,76,0.5))" }}>{c.icon}</div>
      <h2 style={{ margin: "0 0 8px", fontSize: "34px", color: "#c9a84c", textShadow: "0 0 25px rgba(201,168,76,0.4)", letterSpacing: "8px", fontWeight: "normal" }}>{c.title}</h2>
      <p style={{ margin: 0, color: "#6b4c1a", letterSpacing: "3px", fontSize: "12px" }}>{c.sub}</p>
    </div>
  );
}