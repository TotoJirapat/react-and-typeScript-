import type { GangMember } from "../types/rdr2Types";
import { gangMembers } from "../data/rdr2Data";

interface GangMemberCardProps {
  member: GangMember;
}

function GangMemberCard({ member }: GangMemberCardProps) {
  const statusColor: Record<GangMember["status"], string> = {
    Alive: "#4ecc71",
    Dead: "#e84040",
    Unknown: "#c9a84c",
  };

  return (
    <div style={{ background: "linear-gradient(135deg, #130800, #0a0700)", border: "1px solid #2a1500", borderRadius: "3px", padding: "16px 18px", display: "flex", alignItems: "center", gap: "14px" }}>
      <span style={{ fontSize: "26px", flexShrink: 0 }}>{member.emoji}</span>
      <div style={{ flex: 1 }}>
        <p style={{ margin: 0, color: "#c9a84c", fontSize: "14px" }}>{member.name}</p>
        <p style={{ margin: "2px 0 0", color: "#6b4c1a", fontSize: "10px", letterSpacing: "1px", textTransform: "uppercase" }}>{member.role}</p>
      </div>
      <span style={{ padding: "3px 10px", background: `${statusColor[member.status]}18`, border: `1px solid ${statusColor[member.status]}50`, borderRadius: "2px", fontSize: "10px", color: statusColor[member.status], letterSpacing: "1px", flexShrink: 0 }}>
        {member.status}
      </span>
    </div>
  );
}

export default function GangSection() {
  // TypeScript อนุมาน type ให้อัตโนมัติจาก filter
  const alive = gangMembers.filter(m => m.status === "Alive").length;
  const dead  = gangMembers.filter(m => m.status === "Dead").length;

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: "28px" }}>
        <p style={{ color: "#7a5c14", fontSize: "13px", lineHeight: "1.9", margin: "0 0 16px" }}>
          The Van der Linde Gang — a family bound by loyalty, outlawry, and a dream of freedom.
        </p>
        <div style={{ display: "inline-flex", gap: "20px", padding: "12px 24px", background: "rgba(201,168,76,0.04)", border: "1px solid #2a1500", borderRadius: "3px" }}>
          <span style={{ fontSize: "12px", color: "#4ecc71" }}>✓ Alive: {alive}</span>
          <span style={{ fontSize: "12px", color: "#3a2008" }}>|</span>
          <span style={{ fontSize: "12px", color: "#e84040" }}>✕ Fallen: {dead}</span>
          <span style={{ fontSize: "12px", color: "#3a2008" }}>|</span>
          <span style={{ fontSize: "12px", color: "#c9a84c" }}>? Unknown: 1</span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "12px" }}>
        {gangMembers.map((member: GangMember, i: number) => (
          <GangMemberCard key={i} member={member} />
        ))}
      </div>
    </div>
  );
}