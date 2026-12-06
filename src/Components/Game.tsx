// src/Components/Game.tsx
import { useState } from "react";
import Board from "./Board";

interface GameProps {
  onGameEnd: (winner: "X" | "O" | "Draw", squash: boolean) => void;
}

export default function Game({ onGameEnd }: GameProps) {
  const [board, setBoard] = useState<("X" | "O" | null)[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  // Helper from Page 10
  const calculateWinner = (squares: ("X" | "O" | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
      [0, 4, 8], [2, 4, 6],            // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const winner = calculateWinner(board);
  // Conditional from Page 11
  const isDraw = !winner && board.every((square) => square !== null);

  function handleClick(i: number) {
    if (winner || board[i]) return;
    const next = board.slice();
    next[i] = xIsNext ? "X" : "O";
    setBoard(next);
    setXIsNext(!xIsNext);
  }

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Status from Page 11 */}
      <h2 className="text-2xl font-bold text-white tracking-wide">
        {winner ? (
          <span className="text-emerald-400">Winner: {winner} 🏆</span>
        ) : isDraw ? (
          <span className="text-amber-400">Draw! 🤝</span>
        ) : (
          <span>Next player: {xIsNext ? "X" : "O"}</span>
        )}
      </h2>

      <Board board={board} handleClick={handleClick} />

      {/* Result Recording (Only shows when game is over) */}
      {(winner || isDraw) && (
        <div className="flex flex-col gap-3 w-80">
          <button
            onClick={() => {
              // A squash is a win where the loser got 0 squares.
              // In Tic-Tac-Toe, if X wins in 3 moves, O has 0 moves.
              const squash = winner ? board.filter((v) => v !== winner).length === 0 : false;
              onGameEnd(winner || "Draw", squash);
            }}
            className="bg-sky-500 text-white font-bold py-3 rounded-lg hover:bg-sky-400 transition"
          >
            Record Result & Next Game
          </button>
          <button
            onClick={handleReset}
            className="bg-slate-700 text-white font-bold py-2 rounded-lg hover:bg-slate-600 transition"
          >
            Reset Board (Don't Record)
          </button>
        </div>
      )}
    </div>
  );
}