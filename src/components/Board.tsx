import { useState } from "react";
import Square from "./Square";

type BoardProps = {
  squares: (string | null)[];
  onClick: (index: number) => void;
  winningLine: number[];
};

export default function Board({ squares, onClick, winningLine }: BoardProps) {
  return (
    <div>
      <div className="gameBoard">
        {squares.map((square, i) => (
          <Square
            key={i}
            value={square}
            onClick={() => onClick(i)}
            isWinning={winningLine.includes(i)}
          />
        ))}
      </div>
    </div>
  );
}
