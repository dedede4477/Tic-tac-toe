// src/Components/Square.tsx
import Cross from "./Cross";
import Circle from "./Circle";

interface SquareProps {
  value: "X" | "O" | null;
}

export default function Square({ value }: SquareProps) {
  return (
    <div className="w-full h-full flex items-center justify-center p-2">
      {value === "X" && <Cross />}
      {value === "O" && <Circle />}
    </div>
  );
}