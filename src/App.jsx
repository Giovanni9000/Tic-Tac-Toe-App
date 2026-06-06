import { useReducer } from 'react';
import Board from './components/Board';
import { gameReducer, initialState } from './reducers/gameReducer';
import './App.css';

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const handleClick = (index) => {
    dispatch({ type: 'MAKE_MOVE', payload: { index } });
  };

  const restartGame = () => {
    dispatch({ type: 'RESTART' });
  };

  const timeTravel = (step) => {
    dispatch({ type: 'TIME_TRAVEL', payload: { step } });
  };

  let status;
  if (state.winner) {
    status = `Winner: ${state.winner}`;
  } else if (state.isDraw) {
    status = 'Draw!';
  } else {
    status = `Next Player: ${state.currentPlayer}`;
  }

  const winningLine = state.winner ? getWinningLine(state.board) : null;

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>
      <div className="status">{status}</div>
      <Board
        board={state.board}
        winningLine={winningLine}
        onSquareClick={handleClick}
      />
      <div className="controls">
        <button onClick={restartGame}>Restart Game</button>
      </div>
      <div className="history">
        <h3>Move History</h3>
        <ul>
          {state.moveHistory.map((_, idx) => (
            <li key={idx}>
              <button onClick={() => timeTravel(idx)}>
                Go to move #{idx + 1}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function getWinningLine(board) {
  const lines = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  for (let line of lines) {
    const [a,b,c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return line;
    }
  }
  return null;
}

export default App;