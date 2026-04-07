// Interface = กำหนดรูปแบบ Object
export interface Character {
  id: number;
  name: string;
  title: string;
  role: string;
  description: string;
  abilities: string[];
  emoji: string;
  honor: "High" | "Low" | "Neutral"; // Union Type
}

export interface Location {
  id: number;
  name: string;
  region: string;
  type: string;
  description: string;
  emoji: string;
  danger: number;
}

export interface GangMember {
  name: string;
  role: string;
  emoji: string;
  status: "Alive" | "Dead" | "Unknown"; // Union Type
}

// Type Alias = ชื่อย่อของ type ซับซ้อน
export type TabId = "characters" | "locations" | "gang" | "about";