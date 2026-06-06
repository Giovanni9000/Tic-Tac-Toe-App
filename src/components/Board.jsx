import Square from './Square';

export default function Board({ board, winningLine, onSquareClick }) {
  return (
    <div className="board">
      {board.map((value, idx) => (
        <Square
          key={idx}
          value={value}
          onClick={() => onSquareClick(idx)}
          isWinning={winningLine?.includes(idx)}
        />
      ))}
    </div>
  );
}