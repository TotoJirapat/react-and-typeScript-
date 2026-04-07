import type { Character } from "../types/rdr2Types";

// กำหนด Props ด้วย interface
interface CharacterCardProps {
  character: Character;
  isSelected: boolean;
  onClick: () => void; // typed function
}

export default function CharacterCard({
  character,
  isSelected,
  onClick,
}: CharacterCardProps) {
  // Record<K, V> = Object ที่ทุก key เป็น K และ value เป็น V
  const honorColor: Record<Character["honor"], string> = {
    High: "#4a9eff",
    Low: "#e84040",
    Neutral: "#c9a84c",
  };

  return (
    <div
      onClick={onClick}
      style={{
        background: isSelected
          ? "linear-gradient(135deg, #1f0d00, #0d0900)"
          : "linear-gradient(135deg, #130800, #0a0700)",
        border: `1px solid ${isSelected ? "#c9a84c" : "#2a1500"}`,
        borderRadius: "3px",
        padding: "22px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        transform: isSelected ? "translateY(-3px)" : "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "14px",
        }}
      >
        <div
          style={{
            fontSize: "36px",
            width: "58px",
            height: "58px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#0a0700",
            borderRadius: "50%",
            border: `2px solid ${isSelected ? "#c9a84c" : "#2a1500"}`,
            flexShrink: 0,
          }}
        >
          {character.emoji}
        </div>
        <div style={{ flex: 1 }}>
          <h3
            style={{
              margin: 0,
              color: "#c9a84c",
              fontSize: "17px",
              fontWeight: "normal",
            }}
          >
            {character.name}
          </h3>
          <p
            style={{
              margin: "3px 0 0",
              color: "#6b4c1a",
              fontSize: "10px",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}
          >
            {character.title}
          </p>
        </div>
      </div>

      <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
        <span
          style={{
            padding: "3px 10px",
            background: "rgba(107,76,26,0.15)",
            border: "1px solid #3a2008",
            borderRadius: "2px",
            fontSize: "10px",
            color: "#8b6030",
          }}
        >
          {character.role}
        </span>
        <span
          style={{
            padding: "3px 10px",
            background: `${honorColor[character.honor]}18`,
            border: `1px solid ${honorColor[character.honor]}50`,
            borderRadius: "2px",
            fontSize: "10px",
            color: honorColor[character.honor],
          }}
        >
          {character.honor} Honor
        </span>
      </div>

      <p
        style={{
          margin: 0,
          fontSize: "13px",
          color: "#a09060",
          lineHeight: "1.85",
        }}
      >
        {character.description}
      </p>

      {isSelected && (
        <div
          style={{
            borderTop: "1px solid #2a1500",
            paddingTop: "16px",
            marginTop: "16px",
          }}
        >
          <p
            style={{
              margin: "0 0 10px",
              color: "#6b4c1a",
              fontSize: "9px",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            🎯 Skills & Traits
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {character.abilities.map((ab: string, i: number) => (
              <span
                key={i}
                style={{
                  padding: "4px 12px",
                  background: "rgba(201,168,76,0.08)",
                  border: "1px solid #3a2008",
                  borderRadius: "2px",
                  fontSize: "11px",
                  color: "#c9a84c",
                }}
              >
                {ab}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
