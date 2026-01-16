type SquareProps = {
  value: string | null;
  onClick: () => void;
  isWinning: boolean;
};

export default function Square({ value, onClick, isWinning }: SquareProps) {
  return (
    <button
      className={`square ${isWinning ? "winningSquare" : ""}`}
      onClick={onClick}
    >
      {value}
    </button>
  );
}
