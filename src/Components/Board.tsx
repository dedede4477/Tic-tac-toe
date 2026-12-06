// src/Components/Board.tsx
import Square from "./Square";

interface BoardProps {
  board: ("X" | "O" | null)[];
  handleClick: (i: number) => void;
}

export default function Board({ board, handleClick }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-2 w-80 h-80 mx-auto bg-slate-700 p-2 rounded-xl shadow-inner">
      {board.map((value, i) => (
        <button
          key={i}
          onClick={() => handleClick(i)}
          className="bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors"
        >
          <Square value={value} />
        </button>
      ))}
    </div>
  );
}