import { useState, useEffect } from "react";
import Game from "./Components/Game";
import Leaderboard from "./Components/Leaderboard";
import type { PlayerStat } from "./types";

export default function App() {
  const title = "Demario's Tic Tac Toe"; 

  const [playerX, setPlayerX] = useState("");
  const [playerO, setPlayerO] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  const [leaderboard, setLeaderboard] = useState<PlayerStat[]>(() => {
    try {
      const saved = localStorage.getItem("ttt-leaderboard");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("ttt-leaderboard", JSON.stringify(leaderboard));
  }, [leaderboard]);

  const recordResult = (username: string, result: "wins" | "losses" | "squashes") => {
    setLeaderboard((prev) => {
      const existing = prev.find((p) => p.username === username);
      if (existing) {
        return prev.map((p) =>
          p.username === username
            ? { ...p, [result]: p[result] + 1 }
            : p
        );
      }
      return [...prev, { username, wins: 0, losses: 0, squashes: 0, [result]: 1 }];
    });
  };

  const handleGameEnd = (winner: "X" | "O" | "Draw", squash: boolean) => {
    if (winner === "Draw") return;

    const winnerName = winner === "X" ? playerX : playerO;
    const loserName = winner === "X" ? playerO : playerX;

    recordResult(winnerName, "wins");
    recordResult(loserName, "losses");
    
    if (squash) {
      recordResult(winnerName, "squashes");
    }

    setIsPlaying(false);
  };

  const handleDeleteAll = () => {
    if (window.confirm("Are you sure you want to delete all stats?")) {
      setLeaderboard([]);
    }
  };

  const handleKeepTop3 = () => {
    const sorted = [...leaderboard].sort(
      (a, b) => b.wins - a.wins || b.squashes - a.squashes || a.losses - b.losses
    );
    setLeaderboard(sorted.slice(0, 3));
  };

  return (
    <div className="min-h-screen bg-slate-950 p-8 flex flex-col items-center gap-8">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400 text-center mt-4">
        {title}
      </h1>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 p-6 rounded-2xl shadow-xl flex flex-col items-center justify-center min-h-[400px]">
          {!isPlaying ? (
            <div className="flex flex-col gap-4 w-full max-w-xs text-center">
              <h2 className="text-xl font-bold text-white mb-2">Enter Players</h2>
              <input
                type="text"
                placeholder="Player X (Crosses)"
                value={playerX}
                onChange={(e) => setPlayerX(e.target.value)}
                className="p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <input
                type="text"
                placeholder="Player O (Circles)"
                value={playerO}
                onChange={(e) => setPlayerO(e.target.value)}
                className="p-3 rounded-lg bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-lime-500"
              />
              <button
                disabled={!playerX.trim() || !playerO.trim()}
                onClick={() => setIsPlaying(true)}
                className="mt-4 bg-sky-500 text-white font-bold py-3 rounded-lg hover:bg-sky-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Start Game
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="flex justify-between w-full px-4 mb-2 text-white font-semibold">
                <span className="text-sky-400">X: {playerX}</span>
                <span className="text-lime-400">O: {playerO}</span>
              </div>
              <Game onGameEnd={handleGameEnd} />
            </div>
          )}
        </div>

        <Leaderboard 
          players={leaderboard} 
          onDeleteAll={handleDeleteAll} 
          onKeepTop3={handleKeepTop3} 
        />
      </div>
    </div>
  );
}