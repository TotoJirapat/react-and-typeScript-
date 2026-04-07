import type { TabId } from "../types/rdr2Types";

interface HeaderProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  const tabs: { id: TabId; label: string }[] = [
    { id: "characters", label: "🤠 Characters" },
    { id: "locations",  label: "🗺️ Locations" },
    { id: "gang",       label: "🤝 The Gang" },
    { id: "about",      label: "📜 About" },
  ];

  return (
    <header style={{ background: "linear-gradient(180deg, #080401 0%, #110900 100%)", borderBottom: "2px solid #6b4c1a", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 4px 30px rgba(0,0,0,0.95)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "14px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ fontSize: "30px", filter: "drop-shadow(0 0 10px #c9a84c)" }}>🐎</span>
          <div>
            <h1 style={{ margin: 0, fontSize: "18px", color: "#c9a84c", letterSpacing: "5px", textTransform: "uppercase", fontWeight: "normal", textShadow: "0 0 20px rgba(201,168,76,0.5)" }}>Red Dead Redemption</h1>
            <p style={{ margin: 0, fontSize: "8px", color: "#6b4c1a", letterSpacing: "4px", textTransform: "uppercase" }}>Van der Linde Gang · React + TypeScript</p>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              style={{
                padding: "7px 14px", cursor: "pointer", fontFamily: "Georgia, serif",
                background: activeTab === tab.id ? "linear-gradient(135deg, #6b4c1a, #c9a84c)" : "transparent",
                color: activeTab === tab.id ? "#1a0a00" : "#c9a84c",
                border: `1px solid ${activeTab === tab.id ? "#c9a84c" : "#3a2008"}`,
                fontSize: "11px", letterSpacing: "1px", borderRadius: "2px", transition: "all 0.3s",
              }}
            >
              {tab.label}
            </button>
          ))}
        </nav>

      </div>
    </header>
  );
}