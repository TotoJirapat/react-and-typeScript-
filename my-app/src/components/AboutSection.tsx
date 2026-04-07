export default function AboutSection() {
  const stats = [
    { icon: "🏆", label: "Game Awards Won", value: "175+" },
    { icon: "🗺️", label: "Map Size (sq mi)", value: "29" },
    { icon: "🎬", label: "Hours of Cutscenes", value: "60+" },
  ];

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>

      {/* Info Card */}
      <div style={{ background: "linear-gradient(135deg, #140900, #0a0700)", border: "1px solid #2a1500", borderRadius: "3px", padding: "44px", textAlign: "center", marginBottom: "20px" }}>
        <div style={{ fontSize: "54px", marginBottom: "20px", filter: "drop-shadow(0 0 12px rgba(201,168,76,0.4))" }}>🌅</div>
        <h3 style={{ color: "#c9a84c", fontSize: "22px", marginBottom: "18px", letterSpacing: "4px", fontWeight: "normal" }}>RED DEAD REDEMPTION II</h3>
        <p style={{ color: "#a09060", lineHeight: "1.95", marginBottom: "14px", fontSize: "13.5px" }}>
          Set in <strong style={{ color: "#c9a84c" }}>1899</strong>, Red Dead Redemption 2 is an open-world western epic by{" "}
          <strong style={{ color: "#c9a84c" }}>Rockstar Games</strong>. It follows outlaw{" "}
          <strong style={{ color: "#c9a84c" }}>Arthur Morgan</strong> and the Van der Linde Gang as they flee across a fictionalized America — evading agents, rival gangs, and the relentless march of modernity.
        </p>
        <p style={{ color: "#a09060", lineHeight: "1.95", marginBottom: "36px", fontSize: "13.5px" }}>
          A meditation on loyalty, freedom, and the cost of a life outside the law — widely regarded as one of the greatest video games ever created.
        </p>

        {/* Stats Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
          {stats.map((item, i) => (
            <div key={i} style={{ padding: "20px 12px", background: "rgba(201,168,76,0.04)", border: "1px solid #2a1500", borderRadius: "2px" }}>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>{item.icon}</div>
              <div style={{ color: "#c9a84c", fontSize: "24px", marginBottom: "4px" }}>{item.value}</div>
              <div style={{ color: "#6b4c1a", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase" }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quote */}
      <blockquote style={{ margin: 0, padding: "22px 26px", background: "rgba(201,168,76,0.04)", border: "1px solid #2a1500", borderLeft: "3px solid #c9a84c", borderRadius: "2px" }}>
        <p style={{ margin: 0, color: "#c9a84c", fontStyle: "italic", fontSize: "16px", lineHeight: "2" }}>
          "We're thieves in a world that don't want us no more."
        </p>
        <footer style={{ marginTop: "12px", color: "#6b4c1a", fontSize: "11px", letterSpacing: "3px" }}>— DUTCH VAN DER LINDE</footer>
      </blockquote>

    </div>
  );
}