import { useState } from "react";
import type { Location } from "../types/rdr2Types";

interface LocationCardProps {
  location: Location;
}

export default function LocationCard({ location }: LocationCardProps) {
  const [expanded, setExpanded] = useState<boolean>(false);

  return (
    <div onClick={() => setExpanded(prev => !prev)} style={{
      background: expanded ? "linear-gradient(135deg, #150d00, #0a0900)" : "linear-gradient(135deg, #110900, #0a0700)",
      border: `1px solid ${expanded ? "#8b6030" : "#2a1500"}`,
      borderRadius: "3px", padding: "22px", cursor: "pointer", transition: "all 0.3s ease",
      transform: expanded ? "translateY(-2px)" : "none",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "34px", filter: expanded ? "drop-shadow(0 0 8px #c9a84c)" : "none", transition: "filter 0.3s" }}>{location.emoji}</span>
          <div>
            <h3 style={{ margin: 0, color: "#c9a84c", fontSize: "17px", fontWeight: "normal" }}>{location.name}</h3>
            <span style={{ fontSize: "10px", color: "#6b4c1a", letterSpacing: "1px", textTransform: "uppercase" }}>{location.region} · {location.type}</span>
          </div>
        </div>
        {/* Danger Bars */}
        <div style={{ textAlign: "right" }}>
          <div style={{ color: "#6b4c1a", fontSize: "9px", letterSpacing: "1px", marginBottom: "4px", textTransform: "uppercase" }}>Danger</div>
          <div style={{ display: "flex", gap: "3px" }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{ width: "7px", height: "20px", background: i <= location.danger ? "#c9a84c" : "#2a1500", borderRadius: "1px" }} />
            ))}
          </div>
        </div>
      </div>

      <p style={{ margin: "0 0 10px", fontSize: "13px", color: "#a09060", lineHeight: "1.8" }}>{location.description}</p>

      {!expanded
        ? <div style={{ fontSize: "10px", color: "#3a2008", textAlign: "center", letterSpacing: "1px" }}>CLICK TO EXPLORE ▼</div>
        : <div style={{ padding: "10px 14px", background: "rgba(201,168,76,0.05)", border: "1px solid #3a2008", borderRadius: "2px", fontSize: "12px", color: "#8b7040" }}>🗺️ <em>Region: {location.region} — Type: {location.type}</em></div>
      }
    </div>
  );
}