import Board from "./Board";
import { useState } from "react";

type WinnerResult = {
  player: "X" | "O";
  line: number[];
} | null;

function calculateWinner(
  squares: (string | null)[],
): { player: "X" | "O"; line: number[] } | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const line of lines) {
    const [a, b, c] = line;

    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a] as "X" | "O", line };
    }
  }
  return null;
}

export default function Game() {
  const [history, setHistory] = useState<(string | null)[][]>([
    new Array(9).fill(null),
  ]);
  const [stepNumber, setStepNumber] = useState(0);
  const currentSquares = history[stepNumber];

  const activePlayerX = stepNumber % 2 === 0;

  function handleClick(index: number) {
    const historyUpToStep = history.slice(0, stepNumber + 1);
    const current = historyUpToStep[historyUpToStep.length - 1];

    if (current[index] || winner) return;
    const nextSquares = current.slice();

    if (nextSquares[index] || calculateWinner(current)) return;
    nextSquares[index] = activePlayerX ? "X" : "O";

    setHistory([...historyUpToStep, nextSquares]);
    setStepNumber(historyUpToStep.length);
  }

  function jumpTo(move: number) {
    setStepNumber(move);
  }

  const winnerResult = calculateWinner(currentSquares);
  const winner = winnerResult?.player ?? null;
  const winningLine = winnerResult?.line ?? [];

  const isDraw = !winner && currentSquares.every((square) => square !== null);

  let statusMessage: string;

  if (winner) {
    statusMessage = `Winner: ${winner}`;
  } else if (isDraw) {
    statusMessage = "It's a draw!";
  } else {
    statusMessage = `Next player: ${activePlayerX ? "X" : "O"}`;
  }

  return (
    <div className="gameContainer">
      <h1>Tic Tac Toe</h1>
      <div className="gameStatus">
        <p>{statusMessage}</p>
      </div>
      <Board
        squares={currentSquares}
        onClick={handleClick}
        winningLine={winningLine}
      />
      <div className="controls">
        <button
          className="restartButton"
          onClick={() => {
            setHistory([new Array(9).fill(null)]);
            setStepNumber(0);
          }}
        >
          Restart
        </button>
        <div className="moveList">
          {history.map((_, move) => {
            const description =
              move === 0 ? "Go to game start" : `Go to move #${move}`;
            return (
              <button key={move} onClick={() => jumpTo(move)}>
                {description}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
