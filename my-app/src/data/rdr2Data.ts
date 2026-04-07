import type { Character, Location, GangMember } from "../types/rdr2Types";

export const characters: Character[] = [
  { id: 1, name: "Arthur Morgan", title: "The Outlaw's Outlaw", role: "Enforcer", description: "Senior enforcer of the Van der Linde Gang. A man torn between loyalty and conscience — as dangerous as he is complex.", abilities: ["Dead Eye", "Gunslinger", "Horse Bonding", "Tracking"], emoji: "🤠", honor: "Neutral" },
  { id: 2, name: "Dutch van der Linde", title: "The Idealist", role: "Gang Leader", description: "Charismatic visionary and founder of the gang. His plans grow increasingly desperate as lawmen close in.", abilities: ["Leadership", "Oratory", "Combat", "Manipulation"], emoji: "🎩", honor: "Low" },
  { id: 3, name: "John Marston", title: "The Reformed Outlaw", role: "Gunslinger", description: "A man trying to leave his outlaw past behind for his family. John Marston seeks redemption above all else.", abilities: ["Gunslinger", "Survival", "Hunting", "Loyalty"], emoji: "⭐", honor: "High" },
  { id: 4, name: "Sadie Adler", title: "The Widow", role: "Bounty Hunter", description: "A farmer's widow thrust into outlawry by tragedy. Fierce, fearless, and fueled by vengeance.", abilities: ["Sharpshooter", "Close Combat", "Tracking", "Resilience"], emoji: "🔫", honor: "Neutral" },
  { id: 5, name: "Charles Smith", title: "The Silent Type", role: "Hunter & Fighter", description: "Half-Native American frontiersman of unmatched skill. The best fighter in the gang.", abilities: ["Hunting", "Tracking", "Archery", "Hand-to-Hand"], emoji: "🏹", honor: "High" },
  { id: 6, name: "Hosea Matthews", title: "The Old Con Man", role: "Con Artist", description: "Dutch's oldest friend and the gang's sharpest strategic mind. Its wisest voice.", abilities: ["Con Artistry", "Strategy", "Disguise", "Diplomacy"], emoji: "🃏", honor: "Neutral" },
];

export const locations: Location[] = [
  { id: 1, name: "Valentine", region: "New Hanover", type: "Frontier Town", description: "A muddy cattle town full of ranchers and drifters. The gang's first major hub.", emoji: "🏚️", danger: 2 },
  { id: 2, name: "Saint Denis", region: "Lemoyne", type: "Major City", description: "A sprawling gas-lit city with elegance on the surface and deep corruption underneath.", emoji: "🏙️", danger: 3 },
  { id: 3, name: "Blackwater", region: "West Elizabeth", type: "Modern Town", description: "Site of the gang's catastrophic failed ferry robbery. Heavily patrolled — off-limits.", emoji: "⛵", danger: 5 },
  { id: 4, name: "Strawberry", region: "West Elizabeth", type: "Mountain Town", description: "A picturesque resort town — hotbed for O'Driscoll and Pinkerton operations.", emoji: "🏔️", danger: 3 },
  { id: 5, name: "Annesburg", region: "Roanoke Ridge", type: "Mining Town", description: "A gloomy industrial coal town in the northeast. Corrupt and dangerous.", emoji: "⛏️", danger: 4 },
  { id: 6, name: "Emerald Ranch", region: "The Heartlands", type: "Ranch", description: "A mysterious isolated farmstead with dark secrets beneath its pastoral exterior.", emoji: "🌾", danger: 2 },
];

export const gangMembers: GangMember[] = [
  { name: "Arthur Morgan",       role: "Enforcer",     emoji: "🤠", status: "Dead" },
  { name: "Dutch van der Linde", role: "Leader",        emoji: "🎩", status: "Dead" },
  { name: "John Marston",        role: "Gunslinger",   emoji: "⭐", status: "Dead" },
  { name: "Sadie Adler",         role: "Bounty Hunter",emoji: "🔫", status: "Alive" },
  { name: "Charles Smith",       role: "Hunter",        emoji: "🏹", status: "Alive" },
  { name: "Hosea Matthews",      role: "Con Man",       emoji: "🃏", status: "Dead" },
  { name: "Lenny Summers",       role: "Gunslinger",   emoji: "🎯", status: "Dead" },
  { name: "Susan Grimshaw",      role: "Camp Mother",  emoji: "🪢", status: "Dead" },
  { name: "Pearson",             role: "Cook",          emoji: "🍖", status: "Alive" },
  { name: "Javier Escuella",     role: "Outlaw",        emoji: "🎸", status: "Unknown" },
  { name: "Bill Williamson",     role: "Enforcer",     emoji: "💣", status: "Dead" },
  { name: "Tilly Jackson",       role: "Gang Member",  emoji: "✨", status: "Alive" },
];