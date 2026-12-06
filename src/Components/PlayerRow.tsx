// src/Components/PlayerRow.tsx
import type { PlayerStat } from "../types";

interface PlayerRowProps {
  player: PlayerStat;
  rank: number;
}

export default function PlayerRow({ player, rank }: PlayerRowProps) {
  return (
    <div className="flex justify-between items-center p-3 rounded-lg odd:bg-slate-800 text-sm">
      <div className="flex gap-4 items-center">
        <span className="text-slate-400 font-bold w-4">{rank}.</span>
        <span className="font-semibold text-white">{player.username}</span>
      </div>
      <div className="flex gap-3 text-slate-300">
        <span title="Wins">🏆 {player.wins}</span>
        <span title="Squashes">💥 {player.squashes}</span>
        <span title="Losses">💀 {player.losses}</span>
      </div>
    </div>
  );
}