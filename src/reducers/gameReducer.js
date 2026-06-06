export const initialState = {
  board: Array(9).fill(null),
  currentPlayer: 'X',
  winner: null,
  isDraw: false,
  moveHistory: [],
  historyIndex: -1
};

export function gameReducer(state, action) {
  switch (action.type) {
    case 'MAKE_MOVE': {
      const { index } = action.payload;
      if (state.winner || state.isDraw || state.board[index]) return state;

      const newBoard = [...state.board];
      newBoard[index] = state.currentPlayer;

      const winner = calculateWinner(newBoard);
      const isDraw = !winner && newBoard.every(cell => cell !== null);

      const newHistory = state.moveHistory.slice(0, state.historyIndex + 1);
      newHistory.push({ board: newBoard, currentPlayer: state.currentPlayer });

      return {
        ...state,
        board: newBoard,
        currentPlayer: winner ? state.currentPlayer : (state.currentPlayer === 'X' ? 'O' : 'X'),
        winner,
        isDraw,
        moveHistory: newHistory,
        historyIndex: newHistory.length - 1
      };
    }

    case 'RESTART': {
      return {
        ...initialState,
        moveHistory: [],
        historyIndex: -1
      };
    }

    case 'TIME_TRAVEL': {
      const { step } = action.payload;
      const targetState = state.moveHistory[step];
      if (!targetState) return state;
      return {
        ...state,
        board: targetState.board,
        currentPlayer: targetState.currentPlayer,
        winner: calculateWinner(targetState.board),
        isDraw: (!calculateWinner(targetState.board) && targetState.board.every(cell => cell !== null)),
        historyIndex: step
      };
    }

    default:
      return state;
  }
}

function calculateWinner(board) {
  const lines = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  for (let line of lines) {
    const [a,b,c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}
