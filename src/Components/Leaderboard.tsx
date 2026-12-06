// src/Components/Leaderboard.tsx
import type { PlayerStat } from "../types";
import PlayerRow from "./PlayerRow";
import DeleteControls from "./DeleteControls";

interface LeaderboardProps {
  players: PlayerStat[];
  onDeleteAll: () => void;
  onKeepTop3: () => void;
}

export default function Leaderboard({ players, onDeleteAll, onKeepTop3 }: LeaderboardProps) {
  // Sort logic from Page 18
  const sortedPlayers = [...players].sort(
    (a, b) => b.wins - a.wins || b.squashes - a.squashes || a.losses - b.losses
  );

  return (
    <div className="w-full bg-slate-900 p-6 rounded-2xl shadow-xl">
      <h2 className="text-xl font-bold text-white mb-4">Leaderboard</h2>
      
      {players.length === 0 ? (
        <p className="text-slate-500 text-center py-4">No stats recorded yet.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {sortedPlayers.map((p, index) => (
            <PlayerRow key={p.username} player={p} rank={index + 1} />
          ))}
        </div>
      )}

      {players.length > 0 && (
        <DeleteControls onDeleteAll={onDeleteAll} onKeepTop3={onKeepTop3} />
      )}
    </div>
  );
}