import LocationCard from "./LocationCard";
import { locations } from "../data/rdr2Data";
import type { Location } from "../types/rdr2Types";

export default function LocationList() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "20px" }}>
      {locations.map((loc: Location) => (
        <LocationCard key={loc.id} location={loc} />
      ))}
    </div>
  );
}