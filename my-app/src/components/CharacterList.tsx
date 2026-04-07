import { useState } from "react";
import CharacterCard from "./CharacterCard";
import { characters } from "../data/rdr2Data";
import type { Character } from "../types/rdr2Types";

export default function CharacterList() {
  // typed useState — ค่าเป็น number หรือ null
  const [selectedCharId, setSelectedCharId] = useState<number | null>(null);

  const handleClick = (id: number): void => {
    setSelectedCharId(prev => prev === id ? null : id);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "20px" }}>
      {characters.map((char: Character) => (
        <CharacterCard
          key={char.id}
          character={char}
          isSelected={selectedCharId === char.id}
          onClick={() => handleClick(char.id)}
        />
      ))}
    </div>
  );
}