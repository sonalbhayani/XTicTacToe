
import { useState } from "react";

function App() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [currentPlayer, setCurrentPlayer] = useState("X");

  const [scores, setScores] = useState({
    x: 0,
    o: 0,
    draws: 0
  });

  const [winner, setWinner] = useState("");
  const [winningCells, setWinningCells] = useState([]);

  const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  // Check winner
  const checkWinner = (updatedBoard) => {
    for (const pattern of winningPatterns) {
      const [a, b, c] = pattern;

      if (
        updatedBoard[a] &&
        updatedBoard[a] === updatedBoard[b] &&
        updatedBoard[b] === updatedBoard[c]
      ) {
        return pattern;
      }
    }

    return null;
  };

  // Handle cell click
  const handleCellClick = (index) => {
    if (board[index] || winner) return;

    const updatedBoard = [...board];
    updatedBoard[index] = currentPlayer;

    setBoard(updatedBoard);

    const result = checkWinner(updatedBoard);

    if (result) {
      setWinner(currentPlayer);
      setWinningCells(result);

      setScores((prev) => ({
        ...prev,
        [currentPlayer.toLowerCase()]:
          prev[currentPlayer.toLowerCase()] + 1
      }));

      return;
    }

    // Check draw
    if (updatedBoard.every((cell) => cell !== "")) {
      setWinner("Draw");

      setScores((prev) => ({
        ...prev,
        draws: prev.draws + 1
      }));

      return;
    }

    // Change player
    setCurrentPlayer((prev) => prev === "X" ? "O" : "X");
  };

  // Restart round / Play again
  const restartRound = () => {
    setBoard(Array(9).fill(""));
    setCurrentPlayer("X");
    setWinner("");
    setWinningCells([]);
  };

  // Reset everything
  const resetAll = () => {
    restartRound();

    setScores({
      x: 0,
      o: 0,
      draws: 0
    });
  };

  return (
    <div className="bg-red-300 flex items-center justify-center w-full min-h-screen">
      <div className="bg-white p-5 rounded-xl shadow-lg w-80">

        {/* Heading */}
        <h1 className="font-bold text-2xl text-center">
          Tic-Tac-Toe
        </h1>

        {/* Score Section */}
        <div className="flex justify-between gap-2 mt-4">

          <div className="bg-gray-200 p-3 rounded text-center flex-1">
            <p className="text-red-600 font-bold">X</p>
            <p className="font-bold">{scores.x}</p>
          </div>

          <div className="bg-gray-200 p-3 rounded text-center flex-1">
            <p className="font-bold">Draws</p>
            <p className="font-bold">{scores.draws}</p>
          </div>

          <div className="bg-gray-200 p-3 rounded text-center flex-1">
            <p className="text-blue-600 font-bold">O</p>
            <p className="font-bold">{scores.o}</p>
          </div>

        </div>

        {/* Turn Message */}
        <div className="font-bold text-center mt-4">
          {winner === "Draw"
            ? "Game Draw!"
            : winner
              ? `Winner: ${winner}`
              : `Current Turn: ${currentPlayer}`}
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-3 gap-2 mt-4">

          {board.map((item, index) => (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              className={`h-20 border border-gray-300 rounded text-3xl font-bold
                ${
                  winningCells.includes(index)
                    ? "bg-green-400"
                    : "bg-gray-100 hover:bg-gray-200"
                }
                ${
                  item === "X"
                    ? "text-red-600"
                    : "text-blue-600"
                }
              `}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-4">

          <button
            onClick={restartRound}
            className="bg-blue-500 text-white rounded p-2 flex-1"
          >
            {winner ? "Play Again" : "Restart Round"}
          </button>

          <button
            onClick={resetAll}
            className="bg-red-500 text-white rounded p-2 flex-1"
          >
            Reset All
          </button>

        </div>

      </div>
    </div>
  );
}

export default App;
